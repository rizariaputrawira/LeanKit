import assert from "node:assert/strict";
import { test } from "node:test";
import { setImmediate } from "node:timers/promises";
import { registerGoldfish } from "../extensions/goldfish-review.mjs";

const codex = {
  id: "gpt-test", provider: "openai-codex", api: "openai-codex-responses",
  baseUrl: "https://chatgpt.com/backend-api", contextWindow: 128_000,
};
const openai = { ...codex, provider: "openai", api: "openai-responses", baseUrl: "https://api.openai.com/v1" };
const comprehension = {
  id: "fresh", lens: "comprehension", snapshot: { label: "snapshot", text: " \r\nSPEC_CANARY: Reject oversized requests.\r\n" },
  evidence: [], criteria: null,
};
const codebase = {
  id: "source", lens: "codebase",
  snapshot: { label: "draft.md, lines 5-6", text: "PLAN_SLICE_CANARY: Reuse handler.js.\n" },
  evidence: [{ label: "tree <approved>", text: "EVIDENCE_CANARY: src/router.js exists; handler.js absent.\n" }],
  criteria: null,
};
const change = {
  id: "change", lens: "change-acceptance", snapshot: { label: "checklist.md", text: "Acceptance: replace before with after in value.txt.\n" },
  evidence: [
    { label: "before value.txt [present]", text: "before\n" }, { label: "after value.txt [present]", text: "after\n" },
    { label: "before empty.txt [absent]", text: "File absent" }, { label: "after empty.txt [empty]", text: "File present (0 bytes)" },
  ],
  criteria: null,
};
const missingLimit = {
  severity: "Major", location: "Requests", claim: "The limit is undefined", evidence: "Reject oversized requests",
  consequence: "A client cannot know whether a request will pass", recommendation: "Specify the byte limit and rejection status",
};
const missingHandler = {
  severity: "Major", location: "Plan", claim: "Reuse is unsupported", evidence: "The approved listing omits handler.js",
  consequence: "Step one cannot reuse the named file", recommendation: "Verify handler.js or plan for creation",
};
const alternatives = {
  id: "option", lens: "alternatives", snapshot: codebase.snapshot,
  evidence: [{ label: "approved constraints", text: "CONSTRAINT_CANARY: Local deployment only.\r\n" }],
  criteria: null,
};
const revision = {
  id: "recheck", lens: "revision-check", snapshot: codebase.snapshot,
  evidence: [
    { label: "structure-style-1-2", text: "**structure-style-1-2 | Major**\r\n- Location and claim: PRIOR_FINDING_CANARY\r\n" },
    ...codebase.evidence,
  ],
  criteria: null,
};
const revisionFinding = revision.evidence[0];
const stageOneBaseline = { label: "stage-1-baseline", text: " \r\nSTAGE_ONE_BASELINE_CANARY: Validate offline.\r\n" };
const revisionZoomOut = {
  id: "s4-revision-zoom-out", lens: "revision-zoom-out",
  snapshot: { label: "draft.md, lines 1-6", text: "REVISED_DRAFT_CANARY: Cache results in a service.\n" },
  evidence: [stageOneBaseline], criteria: null,
};
const planStyle = { id: "s5-style", lens: "style", snapshot: codebase.snapshot, evidence: [], criteria: null };
const paraphrase = "Requests larger than an unspecified size are rejected.";
const specReport = { paraphrase, findings: [missingLimit] };
const codeReport = { findings: [missingHandler] };

function stopped(report) {
  return { stopReason: "stop", content: [{ type: "text", text: JSON.stringify(report) }] };
}

function encodeJobs(jobs) {
  const snapshots = [];
  const indexes = new Map();
  return {
    snapshots,
    jobs: jobs.map((job) => {
      const { text, ...snapshot } = job.snapshot;
      if (!indexes.has(text)) indexes.set(text, snapshots.push(text) - 1);
      return { ...job, snapshot: { ...snapshot, textIndex: indexes.get(text) } };
    }),
  };
}

function padSnapshot(marker, bytes) {
  return marker + "x".repeat(bytes - Buffer.byteLength(marker, "utf8"));
}

function fixture({ complete = () => stopped(codeReport), apiKey = "fixture-key", model = codex, native, overrides } = {}) {
  const calls = [];
  const credentials = [];
  const schema = Object.fromEntries(["strict", "regex", "max", "min", "nullable", "refine", "int"].map((name) => [name, () => schema]));
  let tool;
  registerGoldfish({ zod: new Proxy({}, { get: () => () => schema }), registerTool: (definition) => { tool = definition; } },
    (...args) => { calls.push(args); return complete(...args); }, native);
  const ctx = {
    model, agent: { kind: "main", id: "PARENT_AGENT_CANARY" }, hasUI: true,
    approvedPlan: "PARENT_PLAN_CANARY", history: ["PARENT_HISTORY_CANARY"], cwd: "/private/parent-path",
    sessionManager: { getSessionId: () => "parent-session" },
    modelRegistry: { getApiKey: (...args) => { credentials.push(args); return apiKey; } },
    ...overrides,
  };
  const runInput = (input, signal) => tool.execute("tool-1", input, signal, undefined, ctx);
  return { calls, credentials, runInput, run: (jobs, signal) => runInput(encodeJobs(jobs), signal) };
}

function assertNoDispatch(run) {
  assert.equal(run.credentials.length, 0);
  assert.equal(run.calls.length, 0);
}

test("interactive main session without a dialog API starts independent requests and returns ordered findings", async () => {
  const pendingSpec = Promise.withResolvers();
  const run = fixture({
    complete: (_model, context) => context.messages[0].content.includes("SPEC_CANARY") ? pendingSpec.promise : stopped(codeReport),
  });
  const result = run.run([comprehension, codebase]);
  await setImmediate();
  assert.equal(run.calls.length, 2, "codebase starts before the first lens completes");
  assert.equal(run.credentials.length, 1);
  assert.equal(run.credentials[0][1], "parent-session");

  const [[model, specContext, specOptions], [, sourceContext, sourceOptions]] = run.calls;
  assert.equal(model, codex);
  assert.match(specContext.systemPrompt, /From the text alone paraphrase user behavior/);
  assert.doesNotMatch(specContext.systemPrompt, /Compare claims of current behavior/);
  assert.match(sourceContext.systemPrompt, /Compare claims of current behavior/);
  assert.doesNotMatch(sourceContext.systemPrompt, /From the text alone paraphrase user behavior/);
  for (const ctx of [specContext, sourceContext]) {
    assert.deepEqual(Object.keys(ctx).sort(), ["messages", "systemPrompt"]);
    assert.equal(ctx.messages.length, 1);
    assert.equal(ctx.messages[0].role, "user");
    assert.doesNotMatch(JSON.stringify(ctx), /PARENT_(?:PLAN|HISTORY|AGENT)_CANARY|\/private\/parent-path/);
  }
  assert.deepEqual(JSON.parse(specContext.messages[0].content), { snapshot: comprehension.snapshot });
  assert.deepEqual(JSON.parse(sourceContext.messages[0].content), { snapshot: codebase.snapshot, evidence: codebase.evidence });
  for (const options of [specOptions, sourceOptions]) {
    const { apiKey, signal, sessionId, fetch: _fetch, ...rest } = options;
    assert.equal(apiKey, "fixture-key");
    assert.ok(signal instanceof AbortSignal);
    assert.match(sessionId, /^[a-f0-9-]{36}$/);
    assert.deepEqual(rest, {
      cacheRetention: "none", storeResponses: false, preferWebsockets: false,
      codexSseMaxAttempts: 1, disableReasoning: true, toolChoice: "none", maxTokens: 2048,
    });
  }
  assert.notEqual(specOptions.sessionId, sourceOptions.sessionId);

  pendingSpec.resolve(stopped(specReport));
  assert.deepEqual((await result).details, { status: "finished", results: [
    { id: "fresh", lens: "comprehension", status: "completed", ...specReport },
    { id: "source", lens: "codebase", status: "completed", ...codeReport },
  ] });
});

const combined = {
  id: "standard", lens: "combined", criteria: null,
  snapshot: { label: "plan.md, lines 1-5", text: "PUBLIC_PLAN_CANARY: Replace queued with waiting.\n" },
  evidence: [{ label: "status.txt", text: "SHARED_SOURCE_CANARY: queued\n" }],
};
const clean = { findings: [] };

test("combined applies both rubrics in one isolated completion and preserves clean axes", async () => {
  for (const design of [codeReport, clean]) {
    const report = { design, readiness: clean };
    const run = fixture({ complete: () => stopped(report) });
    const result = await run.runInput(encodeJobs([combined]));
    assert.equal(run.calls.length, 1);
    const [, context, options] = run.calls[0];
    assert.deepEqual(JSON.parse(context.messages[0].content), { snapshot: combined.snapshot, evidence: combined.evidence });
    assert.match(context.systemPrompt, /Challenge interfaces, invariants, contracts/);
    assert.match(context.systemPrompt, /Require explicit repository-relative write paths/);
    assert.match(context.systemPrompt, /Apply the Design and Readiness rubrics separately/);
    assert.match(context.systemPrompt, /\{"design":\{"findings":\[\]\},"readiness":\{"findings":\[\]\}\}/);
    assert.doesNotMatch(JSON.stringify(context), /PARENT_\w+_CANARY|\/private\/parent-path/);
    assert.equal(options.toolChoice, "none");
    assert.deepEqual(result.details, { status: "finished", results: [
      { id: "standard", lens: "combined", status: "completed", ...report },
    ] });
  }
});

test("malformed combined responses retry only that job and cannot complete either axis", async (t) => {
  const cases = {
    "missing axis": { design: clean },
    "extra top-level key": { design: clean, readiness: clean, findings: [] },
    "extra section key": { design: { ...clean, paraphrase }, readiness: clean },
    "invalid severity": { design: { findings: [{ ...missingHandler, severity: "Warning" }] }, readiness: clean },
    "malformed array": { design: clean, readiness: { findings: {} } },
    "flat report": clean,
  };
  for (const [label, report] of Object.entries(cases)) await t.test(label, async () => {
    const run = fixture({ complete: (_model, context) =>
      stopped(context.messages[0].content.includes("PUBLIC_PLAN_CANARY") ? report : specReport),
    });
    const result = await run.runInput(encodeJobs([combined, comprehension]));
    assert.deepEqual(result.details, { status: "finished", results: [
      { id: "standard", lens: "combined", status: "not run", reason: "Reviewer returned an invalid report" },
      { id: "fresh", lens: "comprehension", status: "completed", ...specReport },
    ] });
    const combinedCalls = run.calls.filter(([, context]) => context.messages[0].content.includes("PUBLIC_PLAN_CANARY"));
    assert.equal(run.calls.length, 3);
    assert.equal(combinedCalls.length, 2);
    const [[, first, firstOptions], [, second, secondOptions]] = combinedCalls;
    assert.equal(first.systemPrompt, second.systemPrompt);
    assert.equal(first.messages[0].content, second.messages[0].content);
    assert.notEqual(firstOptions.sessionId, secondOptions.sessionId);
    assert.doesNotMatch(JSON.stringify([first, second]), /SPEC_CANARY|PARENT_\w+_CANARY|\/private\/parent-path/);
  });
});

test("standalone Batch A transports one shared snapshot but dispatches three isolated requests", async () => {
  const text = ` ${padSnapshot(' \r\n"Shared 界 draft"\r\n', 22 * 1024 - 2)} `;
  const zoomOut = { id: "overview", lens: "zoom-out", snapshot: { ...alternatives.snapshot, text }, evidence: [], criteria: null };
  const option = { ...alternatives, snapshot: { label: "draft.md for alternatives, lines 5-6", text } };
  const fresh = { ...comprehension, snapshot: { ...comprehension.snapshot, text } };
  const jobs = [zoomOut, option, fresh];
  const input = encodeJobs(jobs);
  assert.equal(Buffer.byteLength(text), 22 * 1024);
  assert.ok(Buffer.byteLength(JSON.stringify(jobs)) > 65536);
  assert.ok(Buffer.byteLength(JSON.stringify(input)) <= 131072);
  assert.deepEqual(input.snapshots, [text]);
  assert.deepEqual(input.jobs.map(({ snapshot }) => snapshot.textIndex), [0, 0, 0]);
  const run = fixture({
    complete: (_model, { messages: [{ content }] }) =>
      stopped(JSON.parse(content).snapshot.label === "snapshot" ? specReport : codeReport),
  });
  const { details } = await run.runInput(input);
  assert.equal(details.status, "finished");
  assert.equal(run.calls.length, 3);
  assert.equal(run.credentials.length, 1);
  assert.deepEqual(details.results.map(({ id, status }) => [id, status]), [
    ["overview", "completed"], ["option", "completed"], ["fresh", "completed"],
  ]);
  assert.equal(new Set(run.calls.map(([, , options]) => options.sessionId)).size, 3);
  assert.deepEqual(run.calls.map(([, { messages }]) => messages.map(({ role, content }) => [role, JSON.parse(content)])), [
    [["user", { snapshot: zoomOut.snapshot }]],
    [["user", { snapshot: option.snapshot, evidence: option.evidence }]],
    [["user", { snapshot: fresh.snapshot }]],
  ]);
});

test("staged comparison dispatches both exact 32 KiB slices to revision zoom-out", async () => {
  const text = padSnapshot(' \r\n"CURRENT 界"\r\n', 32 * 1024 - 2) + "\r\n";
  const baseline = padSnapshot(" \r\nBASELINE\r\n", 32 * 1024 - 1) + "\t";
  const job = {
    ...revisionZoomOut, snapshot: { ...revisionZoomOut.snapshot, text },
    evidence: [{ ...stageOneBaseline, text: baseline }],
  };
  assert.equal(Buffer.byteLength(text), 32 * 1024);
  assert.equal(Buffer.byteLength(baseline), 32 * 1024);
  const run = fixture();
  const { details } = await run.run([job]);
  assert.deepEqual(details.results, [{ id: job.id, lens: job.lens, status: "completed", ...codeReport }]);
  assert.equal(run.calls.length, 1);
  assert.deepEqual(JSON.parse(run.calls[0][1].messages[0].content), { snapshot: job.snapshot, evidence: job.evidence });
});

test("revision zoom-out, plan style and codebase receive only their own exact inputs", async () => {
  const run = fixture();
  const { details } = await run.run([revisionZoomOut, planStyle, codebase]);
  assert.deepEqual(details.results.map(({ id, status }) => [id, status]), [
    ["s4-revision-zoom-out", "completed"], ["s5-style", "completed"], ["source", "completed"],
  ]);
  assert.deepEqual(run.calls.map(([, { messages }]) => messages.map(({ role, content }) => [role, JSON.parse(content)])), [
    [["user", { snapshot: revisionZoomOut.snapshot, evidence: [stageOneBaseline] }]],
    [["user", { snapshot: planStyle.snapshot }]],
    [["user", { snapshot: codebase.snapshot, evidence: codebase.evidence }]],
  ]);
  for (const [, { systemPrompt }] of run.calls) {
    assert.doesNotMatch(systemPrompt, /STAGE_ONE_BASELINE_CANARY|PLAN_SLICE_CANARY|REVISED_DRAFT_CANARY|EVIDENCE_CANARY/);
  }
});

test("invalid revision baseline or style evidence blocks the whole batch before authorization", async () => {
  const baselineError = "Revision zoom-out requires exactly one evidence item labeled stage-1-baseline.";
  for (const [invalid, reason] of [
    [{ ...revisionZoomOut, evidence: [] }, baselineError],
    [{ ...revisionZoomOut, evidence: [{ ...stageOneBaseline, label: "prior-revision" }] }, baselineError],
    [{ ...revisionZoomOut, evidence: [stageOneBaseline, revisionFinding] }, baselineError],
    [{ ...planStyle, evidence: codebase.evidence }, "Style does not accept evidence."],
  ]) {
    const run = fixture();
    const response = await run.run([codebase, invalid]);
    assert.equal(response.isError, true);
    assert.equal(response.content[0].text, reason);
    assertNoDispatch(run);
  }
});

test("deep lens evidence reaches only its intended fresh reviewer", async () => {
  const pendingAlternative = Promise.withResolvers();
  const run = fixture({
    complete: (_model, context) => {
      const { snapshot, evidence } = JSON.parse(context.messages[0].content);
      if (evidence?.[0].label === "approved constraints") return pendingAlternative.promise;
      return stopped(snapshot.label === "snapshot" ? specReport : codeReport);
    },
  });
  const jobs = [alternatives, revision, comprehension];
  const result = run.run(jobs);
  await setImmediate();
  assert.equal(run.calls.length, 3, "later lenses start before the first lens completes");
  const sessions = new Set();
  for (const [index, [, context, options]] of run.calls.entries()) {
    const { snapshot, evidence } = jobs[index];
    assert.deepEqual(Object.keys(context).sort(), ["messages", "systemPrompt"]);
    assert.equal(context.messages.length, 1);
    assert.equal(context.messages[0].role, "user");
    assert.deepEqual(JSON.parse(context.messages[0].content), evidence.length ? { snapshot, evidence } : { snapshot });
    assert.doesNotMatch(context.systemPrompt, /CONSTRAINT_CANARY|PRIOR_FINDING_CANARY/);
    assert.doesNotMatch(JSON.stringify(context), /PARENT_(?:PLAN|HISTORY|AGENT)_CANARY|\/private\/parent-path|parent-session/);
    assert.notEqual(options.sessionId, "parent-session");
    sessions.add(options.sessionId);
  }
  assert.equal(sessions.size, jobs.length);
  const noAlternative = { findings: [] };
  pendingAlternative.resolve(stopped(noAlternative));
  assert.deepEqual((await result).details, { status: "finished", results: [
    { id: "option", lens: "alternatives", status: "completed", ...noAlternative },
    { id: "recheck", lens: "revision-check", status: "completed", ...codeReport },
    { id: "fresh", lens: "comprehension", status: "completed", ...specReport },
  ] });
});

test("revision check rejects missing or malformed prior findings before looking up credentials", async () => {
  const result = "Revision check requires a selected prior finding block labeled with its finding ID.";
  for (const evidence of [
    [],
    codebase.evidence,
    [{ ...revisionFinding, label: "structure-style-1-3" }],
    [{ label: "design-0-2", text: "**design-0-2 | Major**\n- Finding" }],
    [{ label: "design-1-0", text: "**design-1-0 | Major**\n- Finding" }],
    [{ label: "design-1-2", text: "**design-1-2 | Minor**\n- Finding" }],
    [{ ...revisionFinding, text: `# Report\n${revisionFinding.text}` }],
  ]) {
    const run = fixture();
    const response = await run.run([{ ...revision, evidence }]);
    assert.equal(response.isError, true);
    assert.equal(response.content[0].text, result);
    assertNoDispatch(run);
  }
});

test("revision check also accepts LF finding blocks without source evidence", async () => {
  const evidence = [{ label: "design-3-11", text: "**design-3-11 | Nit**\n- Location and claim: Check the wording\n" }];
  const run = fixture();
  const response = await run.run([{ ...revision, evidence }]);
  assert.equal(response.details.results[0].status, "completed");
  assert.deepEqual(JSON.parse(run.calls[0][1].messages[0].content), { snapshot: revision.snapshot, evidence });
});

test("headless tool or session and nested agents never dispatch", async () => {
  for (const overrides of [{ hasUI: false }, { toolContext: { hasUI: false } }, { agent: { kind: "sub" } }]) {
    const run = fixture({ overrides });
    assert.deepEqual((await run.run([codebase])).details, { status: "unavailable", results: [
      { id: "source", lens: "codebase", status: "not run", reason: "Reviewer requires an interactive main OMP session" },
    ] });
    assertNoDispatch(run);
  }
});

test("wrong provider/API, gateway and endpoints block credential lookup and dispatch", async () => {
  for (const model of [null, { ...codex, provider: "other" }, { ...openai, api: "openai-completions" },
    { ...openai, transport: "pi-native" }, ...[
      undefined, "https://proxy.example/backend-api", "http://chatgpt.com/backend-api", "https://chatgpt.com/backend-api-test",
      "https://chatgpt.com/backend-api?secret=1", "https://chatgpt.com/backend-api#", "https://user:pass@chatgpt.com/backend-api",
      "https://chatgpt.com/backend-api/../other", "https://chatgpt.com:444/backend-api", "https://api.openai.com/v1",
    ].map((baseUrl) => ({ ...codex, baseUrl }))]) {
    const run = fixture({ model });
    assert.equal((await run.run([codebase])).details.status, "unavailable");
    assertNoDispatch(run);
  }
  const overridden = fixture({ native: () => false });
  assert.equal((await overridden.run([codebase])).details.status, "unavailable");
  assertNoDispatch(overridden);
});

test("a 16384-token model accepts 22 KiB of prose but rejects an over-budget lens before credentials", async () => {
  const contextWindow = 16_384;
  const model = { ...codex, contextWindow };
  const sentence = "The service returns the last saved draft when the editor opens the workspace. ";
  const text = sentence.repeat(Math.ceil(22 * 1024 / sentence.length)).slice(0, 22 * 1024);
  const prose = { ...comprehension, snapshot: { ...comprehension.snapshot, text } };
  assert.equal(Buffer.byteLength(text), 22 * 1024);
  assert.ok(Buffer.byteLength(JSON.stringify(prose)) + 4096 > contextWindow);
  const fit = fixture({ model, complete: () => stopped(specReport) });
  assert.equal((await fit.run([prose])).details.results[0].status, "completed");
  assert.equal(fit.calls.length, 1);
  assert.deepEqual(JSON.parse(fit.calls[0][1].messages[0].content), { snapshot: prose.snapshot });

  const tooLong = { ...prose, snapshot: { ...prose.snapshot, text: " x".repeat(28_000) } };
  const jobs = [codebase, tooLong];
  assert.ok(Buffer.byteLength(JSON.stringify(encodeJobs(jobs))) < 131072);
  const blocked = fixture({ model });
  const { details } = await blocked.run(jobs);
  assert.equal(details.status, "unavailable");
  assert.deepEqual(details.results.map(({ id, status }) => [id, status]), [
    [codebase.id, "not run"], [tooLong.id, "not run"],
  ]);
  const reason = details.results[1].reason;
  const match = /^Reviewer model context is too small for job fresh: estimated (\d+) tokens including response allowance; window is 16384 tokens\. Choose a narrower scope or fewer evidence files\.$/u.exec(reason);
  assert.ok(match, reason);
  assert.ok(Number(match[1]) > contextWindow);
  assert.equal(details.results[0].reason, reason);
  assertNoDispatch(blocked);
});

test("the prepared rubric and user input plus response allowance fit at the exact estimated boundary", async () => {
  const job = { ...comprehension, snapshot: { ...comprehension.snapshot, text: ' \r\nCompare "界🌊" and "plain".\t' } };
  const complete = () => stopped(specReport);
  const capture = fixture({ complete });
  await capture.run([job]);
  const [, { systemPrompt, messages }, options] = capture.calls[0];
  const estimate = (value) => {
    const ascii = value.replace(/[^\x00-\x7f]/gu, "").length;
    return Math.ceil(ascii / 3) + Buffer.byteLength(value) - ascii;
  };
  assert.equal(options.maxTokens, 2048);
  const budget = estimate(systemPrompt) + estimate(messages[0].content) + 64 + 2048;
  const fit = fixture({ model: { ...codex, contextWindow: budget }, complete });
  assert.equal((await fit.run([job])).details.results[0].status, "completed");
  assert.equal(fit.calls.length, 1);
  assert.equal(fit.calls[0][1].systemPrompt, systemPrompt);
  assert.equal(fit.calls[0][1].messages[0].content, messages[0].content);

  const blocked = fixture({ model: { ...codex, contextWindow: budget - 1 }, complete });
  assert.deepEqual((await blocked.run([job])).details, { status: "unavailable", results: [
    { id: job.id, lens: job.lens, status: "not run",
      reason: `Reviewer model context is too small for job ${job.id}: estimated ${budget} tokens including response allowance; window is ${budget - 1} tokens. Choose a narrower scope or fewer evidence files.` },
  ] });
  assertNoDispatch(blocked);
});

test("native transport cannot follow a redirect, relay to a proxy, or resend within one attempt", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response());
  const run = fixture({
    async complete(_model, _context, options) {
      assert.throws(() => options.fetch("https://proxy.example/backend-api/codex/responses"));
      assert.throws(() => options.fetch("https://chatgpt.com/backend-api/codex/responses", { proxy: "https://proxy.example" }));
      await options.fetch("https://chatgpt.com/backend-api/codex/responses", { method: "POST" });
      assert.throws(() => options.fetch("https://chatgpt.com/backend-api/codex/responses"));
      return stopped(codeReport);
    },
  });
  assert.equal((await run.run([codebase])).details.results[0].status, "completed");
  assert.deepEqual(fetch.mock.calls.map((call) => call.arguments), [
    ["https://chatgpt.com/backend-api/codex/responses", { method: "POST", redirect: "error" }],
  ]);
});

test("missing or failed authorization returns a fixed reason without a request", async () => {
  for (const run of [fixture({ apiKey: "" }), fixture({ apiKey: null }), fixture({
    overrides: { modelRegistry: { getApiKey: () => { throw new Error("private credential failure"); } } },
  })]) {
    const { details } = await run.run([codebase]);
    assert.equal(details.status, "unavailable");
    assert.equal(details.results[0].reason, "No authorized reviewer model");
    assert.equal(run.calls.length, 0);
  }
});

test("invalid job shapes fail before credential lookup", async () => {
  const { evidence: _evidence, ...missingEvidence } = comprehension;
  const { criteria: _criteria, ...missingCriteria } = codebase;
  for (const jobs of [[], [...Array(7)].map((_, i) => ({ ...codebase, id: `item-${i}` })), [codebase, codebase],
    [{ ...codebase, id: "UPPER" }], [{ ...codebase, id: "a".repeat(41) }], [{ ...codebase, lens: "unknown" }],
    [{ ...codebase, evidence: Array(17).fill(codebase.evidence[0]) }], [{ ...codebase, extra: true }],
    [{ ...codebase, snapshot: { ...codebase.snapshot, uri: "not allowed" } }],
    [{ ...codebase, snapshot: { label: "a\u0000b", text: "scope" } }], [{ ...codebase, snapshot: { label: "a".repeat(161), text: "scope" } }],
    [{ ...codebase, snapshot: { label: "target", text: " \r\n " } }],
    [missingEvidence], [missingCriteria], [{ ...comprehension, evidence: null }],
    [{ ...comprehension, snapshot: { ...comprehension.snapshot, label: "draft.md" } }],
    [{ ...comprehension, criteria: { label: "criteria", text: "extra" } }],
    [{ ...codebase, criteria: { label: "", text: "" } }],
    [{ ...codebase, criteria: "not applicable" }],
    [{ ...codebase, criteria: { label: "criteria", text: "extra" } }],
    [{ ...codebase, lens: "custom", criteria: null }],
    [{ ...comprehension, evidence: revision.evidence }]]) {
    const run = fixture();
    assert.equal((await run.run(jobs)).isError, true, JSON.stringify(jobs).slice(0, 250));
    assertNoDispatch(run);
  }
});

test("invalid snapshot tables and references fail before credentials or dispatch", async () => {
  const input = encodeJobs([codebase]);
  const [job] = input.jobs;
  const [text] = input.snapshots;
  const withSnapshot = (snapshot) => ({ ...input, jobs: [{ ...job, snapshot }] });
  for (const invalid of [
    { jobs: [codebase] },
    { ...input, extra: true },
    { ...input, snapshots: [] },
    { ...input, snapshots: Array.from({ length: 7 }, (_, i) => `${i}`) },
    { ...input, snapshots: [text, text] },
    { ...input, snapshots: [text, "unreferenced"] },
    { ...input, snapshots: [null] },
    withSnapshot({ textIndex: 0 }),
    withSnapshot({ label: job.snapshot.label }),
    withSnapshot({ ...job.snapshot, text }),
    ...[-1, 0.5, 1, "0", Number.MAX_SAFE_INTEGER + 1].map((textIndex) => withSnapshot({ ...job.snapshot, textIndex })),
  ]) {
    const run = fixture();
    assert.equal((await run.runInput(invalid)).isError, true, JSON.stringify(invalid));
    assertNoDispatch(run);
  }
});

test("oversized UTF-8 envelopes report measured job or batch bytes before dispatch", async () => {
  const text = "界".repeat(44_000);
  const big = { ...comprehension, snapshot: { ...comprehension.snapshot, text } };
  const bigEvidence = { ...revision, evidence: [{ ...revisionFinding, text: revisionFinding.text + text }] };
  const sized = (jobs) => Buffer.byteLength(JSON.stringify(encodeJobs(jobs)), "utf8");
  const roomy = [codebase, alternatives].map((job, i) => ({
    ...job, snapshot: { ...job.snapshot, text: `${i}`.repeat(70 * 1024) },
  }));
  assert.ok(roomy.every((job) => sized([job]) <= 131072));
  const suffix = "serialized UTF-8 bytes; limit is 131072 bytes. Choose a narrower scope or fewer evidence files.";
  for (const [jobs, subject, bytes] of [
    [[big], `job ${big.id}`, sized([big])],
    [[codebase, big], `job ${big.id}`, sized([big])],
    [[alternatives, bigEvidence], `job ${bigEvidence.id}`, sized([bigEvidence])],
    [roomy, "batch", sized(roomy)],
  ]) {
    const run = fixture();
    assert.ok(bytes > 131072);
    assert.deepEqual(await run.run(jobs), {
      content: [{ type: "text", text: `Goldfish ${subject} requires ${bytes} ${suffix}` }],
      details: undefined, isError: true,
    });
    assertNoDispatch(run);
  }
});

test("Lite dispatch conveys changed before/after bytes and absent/empty states to OpenAI", async () => {
  const model = { ...openai, baseUrl: "https://api.openai.com/v1/" };
  const run = fixture({ model, complete: () => stopped({ findings: [] }) });
  const result = await run.run([change]);
  const [[actualModel, ctx]] = run.calls;
  assert.equal(actualModel, model);
  assert.deepEqual(JSON.parse(ctx.messages[0].content), { snapshot: change.snapshot, evidence: change.evidence });
  assert.match(ctx.systemPrompt, /pre-existing state from changes/);
  assert.deepEqual(result.details.results, [{ id: "change", lens: "change-acceptance", status: "completed", findings: [] }]);
});

test("Lite preserves whitespace-only file bytes", async () => {
  const whitespace = {
    ...change,
    evidence: [
      { label: "before value.txt [present]", text: "\n" },
      { label: "after value.txt [present]", text: " \t\r\n" },
    ],
  };
  const run = fixture({ complete: () => stopped({ findings: [] }) });
  const result = await run.run([whitespace]);
  assert.equal(run.calls.length, 1);
  assert.equal(result.details.results[0].status, "completed");
  assert.deepEqual(JSON.parse(run.calls[0][1].messages[0].content), {
    snapshot: whitespace.snapshot, evidence: whitespace.evidence,
  });
});

test("only change-acceptance file contents may be whitespace-only", async () => {
  const replaceText = (index, text) => change.evidence.map((item, i) => i === index ? { ...item, text } : item);
  const invalid = [
    ["zero bytes labeled present", { ...change, evidence: replaceText(0, "") }],
    ["wrong empty marker", { ...change, evidence: replaceText(3, "File absent") }],
    ["wrong absent marker", { ...change, evidence: replaceText(2, "File present (0 bytes)") }],
    ["unpaired side", { ...change, evidence: change.evidence.slice(1) }],
    ["blank change snapshot", { ...change, snapshot: { ...change.snapshot, text: "\n" } }],
    ["blank ordinary evidence", { ...codebase, evidence: [{ ...codebase.evidence[0], text: "\n" }] }],
    ["blank custom criteria", { ...codebase, lens: "custom", criteria: { label: "criteria", text: "\n" } }],
  ];
  for (const [name, job] of invalid) {
    const run = fixture();
    assert.equal((await run.run([job])).isError, true, name);
    assertNoDispatch(run);
  }
});

test("custom criteria are data and never become system instructions", async () => {
  const criteria = { label: "criteria.md", text: "CUSTOM_ONLY_CANARY: Check documented trade-offs.\n" };
  const run = fixture();
  await run.run([{ ...codebase, lens: "custom", criteria }]);
  const [, ctx] = run.calls[0];
  assert.doesNotMatch(ctx.systemPrompt, /CUSTOM_ONLY_CANARY/);
  assert.deepEqual(JSON.parse(ctx.messages[0].content), { snapshot: codebase.snapshot, evidence: codebase.evidence, criteria });
});

test("tool call blocks and oversized reports cannot complete; retry keeps input and changes ID", async () => {
  for (const bad of [
    { ...stopped(codeReport), content: [...stopped(codeReport).content, { type: "toolCall", name: "read" }] },
    { stopReason: "stop", content: [{ type: "text", text: " ".repeat(16 * 1024) + JSON.stringify(codeReport) }] },
    stopped({ ...codeReport, extra: "unexpected" }), stopped({ findings: [{ ...missingHandler, recommendation: " " }] }),
  ]) {
    let attempt = 0;
    const run = fixture({ complete: () => ++attempt === 1 ? bad : stopped(codeReport) });
    const result = await run.run([codebase]);
    assert.equal(run.calls.length, 2);
    assert.equal(run.calls[0][1].messages[0].content, run.calls[1][1].messages[0].content);
    assert.equal(run.calls[0][1].systemPrompt, run.calls[1][1].systemPrompt);
    assert.notEqual(run.calls[0][2].sessionId, run.calls[1][2].sessionId);
    assert.deepEqual(result.details.results, [{ id: "source", lens: "codebase", status: "completed", ...codeReport }]);
  }
});

test("two invalid comprehension reports leave the lens not run, even with no findings", async () => {
  const run = fixture({ complete: (_model, ctx) => stopped(ctx.messages[0].content.includes("SPEC_CANARY") ? { findings: [] } : codeReport) });
  const result = await run.run([comprehension, codebase]);
  assert.equal(run.calls.length, 3);
  assert.deepEqual(result.details.results, [
    { id: "fresh", lens: "comprehension", status: "not run", reason: "Reviewer returned an invalid report" },
    { id: "source", lens: "codebase", status: "completed", ...codeReport },
  ]);
});

test("attempt deadline retries only the timed-out lens, even if completion never settles", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const run = fixture({ complete: (_model, ctx) => ctx.messages[0].content.includes("SPEC_CANARY") ? new Promise(() => {}) : stopped(codeReport) });
  const result = run.run([comprehension, codebase]);
  await setImmediate();
  assert.equal(run.calls.length, 2);
  t.mock.timers.tick(30_000);
  await setImmediate();
  assert.equal(run.calls.length, 3);
  t.mock.timers.tick(30_000);
  assert.deepEqual((await result).details.results, [
    { id: "fresh", lens: "comprehension", status: "not run", reason: "Reviewer timed out" },
    { id: "source", lens: "codebase", status: "completed", ...codeReport },
  ]);
  assert.ok(run.calls[0][2].signal.aborted && run.calls[2][2].signal.aborted);
  assert.notEqual(run.calls[0][2].sessionId, run.calls[2][2].sessionId);
});

test("an already-aborted batch never looks up credentials or dispatches", async () => {
  const controller = new AbortController();
  controller.abort();
  const run = fixture();
  assert.deepEqual((await run.run([codebase], controller.signal)).details, { status: "cancelled", results: [] });
  assertNoDispatch(run);
});

test("aborting a pending credential lookup settles before a late key and never dispatches", async () => {
  const controller = new AbortController();
  const pendingKey = Promise.withResolvers();
  const run = fixture({ apiKey: pendingKey.promise });
  const result = run.run([codebase], controller.signal);
  await setImmediate();
  assert.equal(run.credentials.length, 1);
  const { signal } = run.credentials[0][2];
  assert.equal(signal.aborted, false);
  controller.abort();
  assert.equal(signal.aborted, true);
  assert.deepEqual(await Promise.race([result.then(({ details }) => details), setImmediate("pending")]),
    { status: "cancelled", results: [] });
  pendingKey.resolve("fixture-key");
  await setImmediate();
  assert.equal(run.credentials.length, 1);
  assert.equal(run.calls.length, 0);
});

test("credential deadline settles a lookup that ignores abort without retry or dispatch", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const pendingKey = Promise.withResolvers();
  const run = fixture({ apiKey: pendingKey.promise });
  const result = run.run([codebase, comprehension]);
  await setImmediate();
  assert.equal(run.credentials.length, 1);
  const { signal } = run.credentials[0][2];
  t.mock.timers.tick(29_999);
  assert.equal(signal.aborted, false);
  t.mock.timers.tick(1);
  assert.equal(signal.aborted, true);
  assert.deepEqual(await Promise.race([result.then(({ details }) => details), setImmediate("pending")]), {
    status: "unavailable", results: [
      { id: "source", lens: "codebase", status: "not run", reason: "No authorized reviewer model" },
      { id: "fresh", lens: "comprehension", status: "not run", reason: "No authorized reviewer model" },
    ],
  });
  pendingKey.resolve("fixture-key");
  await setImmediate();
  assert.equal(run.credentials.length, 1);
  assert.equal(run.calls.length, 0);
});

test("aborting an in-flight review does not retry", async () => {
  const controller = new AbortController();
  const run = fixture({ complete: () => new Promise(() => {}) });
  const result = run.run([codebase], controller.signal);
  await setImmediate();
  assert.equal(run.calls.length, 1);
  controller.abort();
  assert.deepEqual((await result).details, { status: "finished", results: [
    { id: "source", lens: "codebase", status: "not run", reason: "Reviewer request aborted" },
  ] });
  assert.equal(run.calls.length, 1);
});

test("provider failure retries once without leaking transport or credential diagnostics", async () => {
  const run = fixture({ complete: () => { throw new Error("HTTP response with fixture-key"); } });
  const result = await run.run([codebase]);
  assert.equal(run.calls.length, 2);
  assert.equal(result.details.results[0].reason, "Reviewer request failed");
  assert.doesNotMatch(JSON.stringify(result), /fixture-key|HTTP response/);
});
