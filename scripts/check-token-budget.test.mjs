import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { appendFileSync, cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { findPackageJSON } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const repo = fileURLToPath(new URL("..", import.meta.url));
const research = "skills/engineering/research";
const protocol = "skills/engineering/egm-protocol";

// Stage the actual parser dependencies once so repeated CLI invocations do not
// resolve modules across a checkout mount (notably NTFS under WSL).
function stageDependencies(scratch) {
  const copied = new Set();
  function stage(name, from) {
    const manifest = findPackageJSON(name, from);
    if (copied.has(manifest)) return;
    copied.add(manifest);
    const source = dirname(manifest);
    const destination = join(scratch, relative(repo, source));
    if (!existsSync(destination)) cpSync(source, destination, { recursive: true });
    const { dependencies } = JSON.parse(readFileSync(join(destination, "package.json"), "utf8"));
    for (const dep of Object.keys(dependencies ?? {})) stage(dep, pathToFileURL(manifest));
  }
  for (const name of ["github-slugger", "markdown-it", "yaml"]) stage(name, import.meta.url);
}

let scratch;
let template;
before(() => {
  scratch = mkdtempSync(join(tmpdir(), "leankit-budget-"));
  template = join(scratch, "template");
  stageDependencies(scratch);
  const rootMarkdown = readdirSync(repo, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md")).map((entry) => entry.name);
  for (const item of [".omp-plugin", "skills", "docs", ...rootMarkdown, "LICENSE", "LICENSE.matt", "NOTICE", "package.json", "package-lock.json"]) {
    cpSync(join(repo, item), join(template, item), { recursive: true });
  }
  for (const item of ["audit-token-budget", "check-frontmatter", "check-notices", "skill-metadata"]) {
    const path = `scripts/${item}.mjs`;
    cpSync(join(repo, path), join(template, path));
  }
});
after(() => { if (scratch) rmSync(scratch, { recursive: true, force: true }); });

function fixture(t) {
  const cwd = mkdtempSync(join(scratch, "case-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  cpSync(template, cwd, { recursive: true });
  const run = (...args) => {
    const result = spawnSync(process.execPath, ["scripts/audit-token-budget.mjs", "--json", ...args], { cwd, encoding: "utf8", timeout: 10_000 });
    assert.ifError(result.error);
    return result;
  };
  const collect = (...args) => {
    const result = run(...args);
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  const rewrite = (file, apply) => writeFileSync(join(cwd, file), apply(readFileSync(join(cwd, file), "utf8")));
  const fail = (args, reason) => {
    const result = run(...args);
    assert.equal(result.status, 1, result.stdout);
    assert.match(result.stderr, reason);
  };
  return { cwd, collect, fail, rewrite };
}

test("Unicode descriptions use decoded code points; Markdown uses raw UTF-8 bytes", (t) => {
  const { collect, fail, rewrite } = fixture(t);
  const file = `${research}/SKILL.md`;
  const describe = (n) => rewrite(file, (text) => text.replace(/^description:.*$/m, `description: "${"😀".repeat(n)}"`));
  describe(120);
  const atLimit = collect("--check");
  assert.equal(atLimit.skills.find((skill) => skill.name === "research").descriptionChars, 120);
  describe(121);
  const over = collect();
  assert.equal(over.markdownFiles[file].bytes - atLimit.markdownFiles[file].bytes, 4);
  assert.equal(over.markdownFiles[file].approxTokens, Math.ceil(over.markdownFiles[file].bytes / 4));
  assert.ok(over.violations.some((text) => text.includes(`${file} description code points: 121 exceeds 120`)));
  fail(["--check"], /research\/SKILL\.md description code points: 121 exceeds 120/);
});

test("invalid metadata fails even without enforcement", (t) => {
  const { rewrite, fail } = fixture(t);
  rewrite(`${research}/SKILL.md`, (text) => text.replace(/^description:.*$/m, "description: bad: YAML"));
  fail([], /research\/SKILL\.md: .*mapping/i);
});

test("Markdown validates real links, reference destinations, images and duplicate heading fragments", (t) => {
  const { cwd, collect, fail, rewrite } = fixture(t);
  const file = `${research}/SKILL.md`;
  writeFileSync(join(cwd, research, "a #b.md"), "# **Café** `ok`\n# **Café** `ok`\n");
  writeFileSync(join(cwd, research, "figure.svg"), '<svg xmlns="http://www.w3.org/2000/svg"/>');
  const links = "\n## Where next?\n\n[own](#where-next) [real][ref] ![figure](figure.svg)\n\n[ref]: a%20%23b.md?x=%20#caf%C3%A9-ok-1\n\n```md\n[example](bad.md#no)\n```\n";
  appendFileSync(join(cwd, file), links);
  collect();
  rewrite(file, (text) => text.replace("#caf%C3%A9-ok-1", "#missing"));
  fail([], /research\/SKILL\.md: .*heading #missing does not exist/);
  rewrite(file, (text) => text.replace("a%20%23b.md", "missing.md"));
  fail([], /research\/SKILL\.md: .*missing\.md.*target does not exist/);
  rewrite(file, (text) => text.replace("missing.md", "%GG"));
  fail([], /research\/SKILL\.md: .*%GG.*URI malformed/);
  rewrite(file, (text) => text.replace("%GG", "../README.md"));
  fail([], /research\/SKILL\.md: .*escapes the installed skill/);
});

test("baseline rejects missing and incompatible history, and detects paired class flips and changed protected bytes", (t) => {
  const { cwd, collect, fail, rewrite } = fixture(t);
  const original = collect();
  fail(["--baseline", "missing.json"], /missing\.json: .*ENOENT/);
  writeFileSync(join(cwd, "malformed.json"), "{");
  fail(["--baseline", "malformed.json"], /malformed\.json: /);
  const oldComparison = original.comparison.map((file) => {
    if (file === `${protocol}/PLANNING.md`) return "skills/engineering/egm/SKILL.md";
    return file.replace(`${protocol}/EXECUTION.md`, "skills/engineering/egm/EXECUTION.md")
      .replace(`${protocol}/WHOLE-SPEC.md`, "skills/engineering/egm/WHOLE-SPEC.md");
  }).sort();
  writeFileSync(join(cwd, "before.json"), JSON.stringify({ ...original, comparison: oldComparison }));
  fail(["--baseline", "before.json"], /before\.json: incompatible/);
  const oldCore = original.coreSkills.slice();
  oldCore.splice(1, 0, "egm");
  writeFileSync(join(cwd, "before.json"), JSON.stringify({ ...original, coreSkills: oldCore }));
  fail(["--baseline", "before.json"], /before\.json: incompatible/);
  writeFileSync(join(cwd, "before.json"), JSON.stringify(original));
  rewrite(`${research}/SKILL.md`, (text) => text.replace(/(^description:.*$)/m, "$1\ndisable-model-invocation: true"));
  appendFileSync(join(cwd, research, "agents/openai.yaml"), "\npolicy:\n  allow_implicit_invocation: false\n");
  appendFileSync(join(cwd, research, "SOURCES.md"), "\n<!-- protected bytes changed -->\n");
  fail(["--check", "--baseline", "before.json"], /research: skill or invocation identity changed[\s\S]*research\/SOURCES\.md: protected path or SHA-256 changed/);
});

test("specialized protocol assets count toward both remainder and total, not the integrated route", (t) => {
  const { cwd, collect } = fixture(t);
  const before = collect("--check");
  const extra = "\n\nBudget fixture: café.\n";
  appendFileSync(join(cwd, protocol, "LITE.md"), extra);
  const after = collect();
  const growth = Buffer.byteLength(extra);
  assert.equal(after.totals.remainderBytes - before.totals.remainderBytes, growth);
  assert.equal(after.totals.bytes - before.totals.bytes, growth);
  assert.equal(after.totals.egmEntryBytes, before.totals.egmEntryBytes);
  assert.equal(after.totals.integratedBytes, before.totals.integratedBytes);
  assert.equal(after.totals.protocolSharedBytes, before.totals.protocolSharedBytes);
});

test("integrated planning enforces its own entry cap after the move", (t) => {
  const { cwd, collect, fail } = fixture(t);
  const before = collect("--check");
  const padding = 9501 - before.totals.egmEntryBytes;
  appendFileSync(join(cwd, protocol, "PLANNING.md"), "\n".repeat(padding));
  fail(["--check"], /egm-protocol\/PLANNING\.md bytes: 9501 exceeds 9500/);
});

test("the pre-companion route can be measured but cannot pass enforcement", (t) => {
  const { cwd, collect, fail, rewrite } = fixture(t);
  const dir = "skills/engineering/code-review";
  rmSync(join(cwd, dir, "SMELL-BASELINE.md"));
  rewrite(`${dir}/SKILL.md`, (text) => text.replace(/\[[^\]]*\]\((?:\.\/)?SMELL-BASELINE\.md\)/g, "SMELL-BASELINE.md"));
  const baseline = collect();
  assert.equal(baseline.totals.codeReviewRouteBytes, baseline.markdownFiles[`${dir}/SKILL.md`].bytes);
  fail(["--check"], /code-review\/SMELL-BASELINE\.md: required/);
});
