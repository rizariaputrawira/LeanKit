import assert from "node:assert/strict";
import { test } from "node:test";
import { setImmediate } from "node:timers/promises";
import { registerGoldfish } from "../extensions/goldfish-review.mjs";

const yes = { data: { dispatch: "yes" } };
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
const paraphrase = "Requests larger than an unspecified size are rejected.";
const specReport = { paraphrase, findings: [missingLimit] };
const codeReport = { findings: [missingHandler] };

function stopped(report) {
  return { stopReason: "stop", content: [{ type: "text", text: JSON.stringify(report) }] };
}

function fixture({ complete = () => stopped(codeReport), dialog = () => yes, apiKey = "fixture-key", model = codex, native, overrides } = {}) {
  const calls = [];
  const forms = [];
  const credentials = [];
  const schema = { strict: () => schema, regex: () => schema, max: () => schema, min: () => schema, nullable: () => schema };
  let tool;
  registerGoldfish({ zod: new Proxy({}, { get: () => () => schema }), registerTool: (definition) => { tool = definition; } },
    (...args) => { calls.push(args); return complete(...args); }, native);
  const ctx = {
    model, agent: { kind: "main", id: "PARENT_AGENT_CANARY" }, hasUI: true,
    approvedPlan: "PARENT_PLAN_CANARY", history: ["PARENT_HISTORY_CANARY"], cwd: "/private/parent-path",
    sessionManager: { getSessionId: () => "parent-session" },
    modelRegistry: { getApiKey: (...args) => { credentials.push(args); return apiKey; } },
    ui: { formDialog: (...args) => { forms.push(args); return dialog(...args); } },
    ...overrides,
  };
  return { calls, forms, credentials, run: (jobs, signal) => tool.execute("tool-1", { jobs }, signal, undefined, ctx), tool, ctx };
}

function assertNoDispatch(run, { forms = 0, credentials = 0 } = {}) {
  assert.equal(run.forms.length, forms);
  assert.equal(run.credentials.length, credentials);
  assert.equal(run.calls.length, 0);
}

test("explicit Yes sends two independent, bounded requests and returns ordered findings", async () => {
  const consent = Promise.withResolvers();
  const pendingSpec = Promise.withResolvers();
  const run = fixture({
    dialog: () => consent.promise,
    complete: (_model, context) => context.messages[0].content.includes("SPEC_CANARY") ? pendingSpec.promise : stopped(codeReport),
  });
  const result = run.run([comprehension, codebase]);
  await setImmediate();
  assertNoDispatch(run, { forms: 1 });
  assert.match(run.forms[0][0], /Run Goldfish review\?/);
  assert.match(run.forms[0][0], /openai-codex\/gpt-test/);
  assert.match(run.forms[0][0], /value="no" checked/);
  assert.match(run.forms[0][0], /tree &lt;approved&gt;/);
  assert.doesNotMatch(run.forms[0][0], /SPEC_CANARY|EVIDENCE_CANARY/);
  assert.equal(run.forms[0][1].timeout, 60_000);
  consent.resolve(yes);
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

test("standalone Batch A asks once and shares only approved items on Yes, none on No", async () => {
  const zoomOut = { id: "overview", lens: "zoom-out", snapshot: alternatives.snapshot, evidence: [], criteria: null };
  const jobs = [zoomOut, alternatives, comprehension];
  for (const dispatch of ["yes", "no"]) {
    const consent = Promise.withResolvers();
    const run = fixture({
      dialog: () => consent.promise,
      complete: (_model, { messages: [{ content }] }) =>
        stopped(JSON.parse(content).snapshot.label === "snapshot" ? specReport : codeReport),
    });
    const pending = run.run(jobs);
    await setImmediate();
    assertNoDispatch(run, { forms: 1 });
    const [[form]] = run.forms;
    assert.match(form, /Run Goldfish review\?/);
    assert.match(form, /zoom-out \(overview\): draft\.md, lines 5-6<\/li>/);
    assert.match(form, /alternatives \(option\): draft\.md, lines 5-6; approved constraints<\/li>/);
    assert.match(form, /comprehension \(fresh\): snapshot<\/li>/);
    consent.resolve({ data: { dispatch } });
    const { details } = await pending;
    if (dispatch === "no") {
      assert.equal(details.status, "cancelled");
      assertNoDispatch(run, { forms: 1 });
      continue;
    }
    assert.equal(run.forms.length, 1);
    assert.equal(run.credentials.length, 1);
    assert.deepEqual(details.results.map(({ id, status }) => [id, status]), [
      ["overview", "completed"], ["option", "completed"], ["fresh", "completed"],
    ]);
    assert.equal(new Set(run.calls.map(([, , options]) => options.sessionId)).size, 3);
    assert.deepEqual(run.calls.map(([, { messages }]) => messages.map(({ role, content }) => [role, JSON.parse(content)])), [
      [["user", { snapshot: zoomOut.snapshot }]],
      [["user", { snapshot: alternatives.snapshot, evidence: alternatives.evidence }]],
      [["user", { snapshot: comprehension.snapshot }]],
    ]);
  }
});

test("deep lens evidence reaches only its intended fresh reviewer after consent", async () => {
  const consent = Promise.withResolvers();
  const pendingAlternative = Promise.withResolvers();
  const run = fixture({
    dialog: () => consent.promise,
    complete: (_model, context) => {
      const { snapshot, evidence } = JSON.parse(context.messages[0].content);
      if (evidence?.[0].label === "approved constraints") return pendingAlternative.promise;
      return stopped(snapshot.label === "snapshot" ? specReport : codeReport);
    },
  });
  const jobs = [alternatives, revision, comprehension];
  const result = run.run(jobs);
  await setImmediate();
  assertNoDispatch(run, { forms: 1 });
  assert.match(run.forms[0][0], /\balternatives\b/);
  assert.match(run.forms[0][0], /\brevision-check\b/);
  assert.match(run.forms[0][0], /\bstructure-style-1-2\b/);
  assert.doesNotMatch(run.forms[0][0], /CONSTRAINT_CANARY|PRIOR_FINDING_CANARY/);
  consent.resolve(yes);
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

test("revision check rejects missing or malformed prior findings before consent", async () => {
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

test("decline, dismiss and positive timeout never fetch credentials or dispatch", async () => {
  for (const answer of [{ data: { dispatch: "no" } }, undefined, { ...yes, timedOut: true }]) {
    for (const jobs of [[codebase], [alternatives, revision, comprehension]]) {
      const run = fixture({ dialog: () => answer });
      assert.deepEqual((await run.run(jobs)).details, { status: "cancelled", results: [] });
      assertNoDispatch(run, { forms: 1 });
    }
  }
});

test("headless, nested and missing/failed form capability never dispatch", async () => {
  for (const overrides of [{ hasUI: false }, { toolContext: { hasUI: false } }, { agent: { kind: "sub" } }, { ui: {} }]) {
    const run = fixture({ overrides });
    assert.deepEqual((await run.run([codebase])).details, { status: "unavailable", results: [
      { id: "source", lens: "codebase", status: "not run", reason: "Reviewer confirmation unavailable" },
    ] });
    assertNoDispatch(run);
  }
  const run = fixture({ dialog: () => { throw new Error("private UI detail"); } });
  assert.match((await run.run([codebase])).content[0].text, /Reviewer confirmation unavailable/);
  assertNoDispatch(run, { forms: 1 });
});

test("wrong provider/API, gateway, endpoints and context size never reach approval", async () => {
  for (const model of [null, { ...codex, provider: "other" }, { ...openai, api: "openai-completions" },
    { ...openai, transport: "pi-native" }, { ...codex, contextWindow: 4096 }, ...[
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

test("invalid job shapes and oversized UTF-8 batches fail before consent", async () => {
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
    [{ ...comprehension, evidence: revision.evidence }],
    [codebase, { ...comprehension, snapshot: { label: "snapshot", text: "界".repeat(22_000) } }],
    [alternatives, { ...revision, evidence: [{ ...revisionFinding, text: revisionFinding.text + "界".repeat(22_000) }] }]]) {
    const run = fixture();
    assert.equal((await run.run(jobs)).isError, true, JSON.stringify(jobs).slice(0, 250));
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

test("Lite preserves whitespace-only file bytes after explicit Yes and sends nothing on No", async () => {
  const whitespace = {
    ...change,
    evidence: [
      { label: "before value.txt [present]", text: "\n" },
      { label: "after value.txt [present]", text: " \t\r\n" },
    ],
  };
  const approved = fixture({ complete: () => stopped({ findings: [] }) });
  const result = await approved.run([whitespace]);
  assert.equal(approved.forms.length, 1);
  assert.equal(approved.calls.length, 1);
  assert.equal(result.details.results[0].status, "completed");
  assert.deepEqual(JSON.parse(approved.calls[0][1].messages[0].content), {
    snapshot: whitespace.snapshot, evidence: whitespace.evidence,
  });

  const declined = fixture({ dialog: () => ({ data: { dispatch: "no" } }) });
  assert.equal((await declined.run([whitespace])).details.status, "cancelled");
  assertNoDispatch(declined, { forms: 1 });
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

test("form deadline cancels an unresponsive dialog and late Yes cannot dispatch", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const consent = Promise.withResolvers();
  const run = fixture({ dialog: () => consent.promise });
  const result = run.run([codebase]);
  await setImmediate();
  t.mock.timers.tick(60_000);
  assert.deepEqual((await result).details, { status: "cancelled", results: [] });
  consent.resolve(yes);
  await setImmediate();
  assertNoDispatch(run, { forms: 1 });
});

test("aborting the form or a running batch never retries or authorizes a late Yes", async () => {
  for (const phase of ["form", "review"]) {
    const controller = new AbortController();
    const pending = Promise.withResolvers();
    const run = fixture(phase === "form" ? { dialog: () => pending.promise } : { complete: () => pending.promise });
    const result = run.run([codebase], controller.signal);
    await setImmediate();
    controller.abort();
    const { details } = await result;
    if (phase === "form") {
      assert.deepEqual(details, { status: "cancelled", results: [] });
      pending.resolve(yes);
      assertNoDispatch(run, { forms: 1 });
    } else {
      assert.equal(details.results[0].reason, "Reviewer request aborted");
      assert.equal(run.calls.length, 1);
    }
  }
});

test("provider failure retries once without leaking transport or credential diagnostics", async () => {
  const run = fixture({ complete: () => { throw new Error("HTTP response with fixture-key"); } });
  const result = await run.run([codebase]);
  assert.equal(run.calls.length, 2);
  assert.equal(result.details.results[0].reason, "Reviewer request failed");
  assert.doesNotMatch(JSON.stringify(result), /fixture-key|HTTP response/);
});
