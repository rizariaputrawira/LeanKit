import { appendFileSync, cpSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { coreSkills, readSkillMetadata, skillBody } from "./skill-metadata.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), "leankit-omp-"));
const source = join(scratch, "source");
const home = join(scratch, "home");
const project = join(scratch, "project");
const temp = join(scratch, "tmp");
const path = (process.env.PATH ?? "").split(":").map((part) => resolve(process.cwd(), part || ".")).join(":");
const env = { PATH: path, HOME: home, TMPDIR: temp, LC_ALL: "C" };

function runIn(cwd, home, ...args) {
  const command = `omp ${args.join(" ")}`;
  const result = spawnSync("omp", args, { cwd, env: { ...env, HOME: home }, encoding: "utf8", timeout: 15000, maxBuffer: 16 * 1024 * 1024 });
  if (result.error?.code === "ENOENT") throw new Error(`${command} failed: omp not found on PATH; install OMP or add it to PATH`);
  if (result.error || result.status !== 0) {
    throw new Error(`${command} failed: ${result.error?.message ?? `exit ${result.status}`}\n${result.stderr || result.stdout || ""}`);
  }
  return result;
}
function run(...args) { return runIn(project, home, ...args); }
function json(...args) {
  const result = run(...args);
  try { return JSON.parse(result.stdout); }
  catch (error) { throw new Error(`omp ${args.join(" ")}: invalid JSON: ${error.message}\n${result.stderr}`); }
}
function assert(condition, message) { if (!condition) throw new Error(message); }
function inside(parent, child) {
  const rel = relative(parent, child);
  return rel !== "" && rel !== ".." && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
}
function bytesEqual(a, b) { return readFileSync(a).equals(readFileSync(b)); }
function* skillFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(file);
    else if (entry.isFile()) yield file;
  }
}
try {
  for (const dir of [source, home, project, temp]) mkdirSync(dir);
  for (const item of [".omp-plugin", "extensions", "skills", "package.json", "LICENSE", "LICENSE.matt", "NOTICE"]) {
    cpSync(join(root, item), join(source, item), { recursive: true });
  }
  console.log(run("--version").stdout.trim());
  run("plugin", "marketplace", "add", source);
  run("plugin", "install", "leankit@rizariaputrawira");
  const plugins = json("plugin", "list", "--json");
  const plugin = plugins.marketplace.filter((item) => item.id === "leankit@rizariaputrawira");
  assert(plugin.length === 1 && plugin[0].entries.length === 1 && plugin[0].entries[0].scope === "user", "Expected exactly one user-scoped leankit installation");
  const cache = realpathSync(plugin[0].entries[0].installPath);
  assert(inside(realpathSync(home), cache), `Cache is outside scratch HOME: ${cache}`);
  const catalogPath = ".omp-plugin/marketplace.json";
  const { plugins: entries } = JSON.parse(readFileSync(join(source, catalogPath), "utf8"));
  const [entry] = entries;
  assert(entries.length === 1 && entry.name === "leankit" && entry.source === "./", `${catalogPath}: expected the sole leankit root entry`);
  assert(plugin[0].entries[0].version === entry.version, `Installed version ${plugin[0].entries[0].version} differs from catalog version ${entry.version}`);
  assert(bytesEqual(join(source, catalogPath), join(cache, catalogPath)), "Installed marketplace catalog differs");
  const expected = new Map();
  for (const skill of entry.skills) {
    const file = join(root, skill, "SKILL.md");
    const data = readSkillMetadata(file);
    assert(!expected.has(data.name), `Duplicate catalog skill name ${data.name}`);
    expected.set(data.name, { dir: join(cache, skill), hide: data["disable-model-invocation"] === true });
  }
  for (const item of ["extensions/goldfish.mjs", "extensions/goldfish-review.mjs"]) {
    assert(bytesEqual(join(source, item), join(cache, item)), `Installed Goldfish adapter differs: ${item}`);
  }
  const listingResult = run("skill", "list", "--json");
  let listing;
  try { listing = JSON.parse(listingResult.stdout); } catch (error) { throw new Error(`omp skill list --json: invalid JSON: ${error.message}`); }
  assert(!listingResult.stderr.trim(), `Discovery warnings: ${listingResult.stderr}`);
  assert(!listing.warnings?.length, `Discovery warnings: ${JSON.stringify(listing.warnings)}`);
  const seen = new Set();
  for (const skill of listing.skills) {
    assert(!seen.has(skill.name), `Duplicate discovered skill ${skill.name}`);
    seen.add(skill.name);
    const want = expected.get(skill.name);
    assert(want, `Extra discovered skill ${skill.name}`);
    assert(skill.baseDir === want.dir && skill.filePath === join(want.dir, "SKILL.md"), `${skill.name}: unexpected discovery path ${skill.filePath}`);
    assert(typeof skill.hide === "boolean" && skill.hide === want.hide, `${skill.name}: unexpected hide value ${skill.hide}`);
  }
  for (const name of expected.keys()) assert(seen.has(name), `Missing discovered skill ${name}`);
  assert(expected.size === 37, `Expected 37 skills, got ${expected.size}`);
  for (const phase of ["egm", "egm-brainstorm", "egm-draft", "egm-review", "egm-review-loop", "egm-resolve", "egm-lite", "egm-bootstrap", "egm-drift-report"]) {
    assert(expected.get(phase)?.hide === true, `${phase} must be hidden from model discovery`);
  }
  assert(expected.get("egm-protocol")?.hide === false, "egm-protocol must be discoverable");
  for (const asset of ["ARTIFACTS.md", "REVIEWERS.md", "RESOLUTION.md", "RUBRICS.json", "DEEP-REVIEW.md"]) {
    const path = `skills/engineering/egm-protocol/${asset}`;
    assert(bytesEqual(join(source, path), join(cache, path)), `Protocol asset differs: ${asset}`);
    assert(run("read", `skill://egm-protocol/${asset}`).stdout.includes(readFileSync(join(source, path), "utf8").trim()), `Protocol asset URI differs: ${asset}`);
  }
  const smells = "skills/engineering/code-review/SMELL-BASELINE.md";
  assert(run("read", "skill://code-review/SMELL-BASELINE.md").stdout.includes(readFileSync(join(source, smells), "utf8").trim()), "Code review smell baseline URI differs");
  for (const [asset, heading] of [["WHOLE-SPEC.md", "# Deliver a whole spec"], ["EXECUTION.md", "# Execute atomic work"]]) {
    const path = `skills/engineering/egm/${asset}`;
    assert(bytesEqual(join(source, path), join(cache, path)), `Installed EGM asset differs: ${asset}`);
    const content = readFileSync(join(source, path), "utf8").trim();
    const result = run("read", `skill://egm/${asset}`).stdout;
    assert(result.includes(heading) && result.includes(content), `EGM asset URI differs: ${asset}`);
  }
  for (const item of ["LICENSE", "LICENSE.matt", "NOTICE"]) assert(bytesEqual(join(source, item), join(cache, item)), `Attribution differs: ${item}`);
  for (const skill of entry.skills) {
    for (const file of skillFiles(join(source, skill))) {
      const item = relative(source, file);
      assert(bytesEqual(file, join(cache, item)), `Installed skill file differs: ${item}`);
    }
  }
  for (const [uri, text] of [["skill://egm", "# Elephant-Goldfish"], ["skill://ask-leankit", "# Ask LeanKit"], ["skill://setup-leankit", "# Setup LeanKit"], ["skill://tdd", "# Test-Driven Development"], ["skill://ask-leankit/PHASE-BOUNDARIES.md", "# Phase boundaries"]]) {
    assert(run("read", uri).stdout.includes(text), `${uri}: expected ${text}`);
  }
  const standalone = join(scratch, "standalone");
  const standaloneHome = join(scratch, "standalone-home");
  const standaloneSkills = join(standalone, ".omp", "skills");
  mkdirSync(standaloneSkills, { recursive: true });
  mkdirSync(standaloneHome);
  for (const name of ["egm", "egm-review", "egm-protocol"]) {
    symlinkSync(join(source, "skills", "engineering", name), join(standaloneSkills, name), "dir");
  }
  for (const [uri, text] of [["skill://egm-review", "# Review"], ["skill://egm-protocol/REVIEWERS.md", "# Goldfish reviewers"], ["skill://egm-protocol/DEEP-REVIEW.md", readFileSync(join(source, "skills/engineering/egm-protocol/DEEP-REVIEW.md"), "utf8").trim()], ["skill://egm/WHOLE-SPEC.md", readFileSync(join(source, "skills/engineering/egm/WHOLE-SPEC.md"), "utf8").trim()], ["skill://egm/EXECUTION.md", readFileSync(join(source, "skills/engineering/egm/EXECUTION.md"), "utf8").trim()]]) {
    const result = spawnSync("omp", ["read", uri], { cwd: standalone, env: { ...env, HOME: standaloneHome }, encoding: "utf8", timeout: 15000 });
    assert(result.status === 0 && result.stdout.includes(text), `Standalone linked install failed to read ${uri}: ${result.stderr}`);
  }
  const coreProject = join(scratch, "core");
  const coreHome = join(scratch, "core-home");
  const coreDir = join(coreProject, ".omp", "skills");
  mkdirSync(coreDir, { recursive: true });
  mkdirSync(coreHome);
  const core = new Map();
  for (const name of coreSkills) {
    const installed = expected.get(name);
    assert(installed && !core.has(name), `Unknown or duplicate core skill ${name}`);
    const dir = join(coreDir, name);
    const packaged = join(source, relative(cache, installed.dir));
    symlinkSync(packaged, dir, "dir");
    core.set(name, { dir, packaged, hide: installed.hide });
  }
  const coreResult = runIn(coreProject, coreHome, "skill", "list", "--json");
  const coreListing = JSON.parse(coreResult.stdout);
  assert(!coreListing.warnings?.length && !coreResult.stderr.trim(), "Unexpected core discovery warnings");
  const coreSeen = new Set();
  for (const { name, hide, filePath } of coreListing.skills) {
    const want = core.get(name);
    assert(want && !coreSeen.has(name), `Extra or duplicate core discovery: ${name}`);
    // OMP builds differ on whether a standalone listing preserves the symlink.
    assert([want.dir, want.packaged].some((dir) => filePath === join(dir, "SKILL.md")) &&
      hide === want.hide, `${name}: unexpected core path or visibility: ${filePath}, ${hide}`);
    coreSeen.add(name);
    for (const file of skillFiles(want.packaged)) {
      if (!/\.(md|json)$/.test(file) || file.endsWith("/SKILL.md") || file.endsWith("/SOURCES.md")) continue;
      const asset = relative(want.packaged, file);
      const content = readFileSync(file, "utf8").trim();
      assert(runIn(coreProject, coreHome, "read", `skill://${name}/${asset}`).stdout.includes(content), `Core asset URI differs: ${name}/${asset}`);
    }
  }
  assert(coreSeen.size === core.size, `Missing core skills: ${[...core.keys()].filter((name) => !coreSeen.has(name)).join(", ")}`);
  const collisions = [
    { name: "egm-review", hide: true, marker: "Upstream public name fixture." },
    { name: "code-review", hide: false, marker: "Foreign model helper fixture." },
  ];
  for (const { name, marker } of collisions) {
    const fixtureDir = join(project, ".omp", "skills", name);
    mkdirSync(fixtureDir, { recursive: true });
    writeFileSync(join(fixtureDir, "SKILL.md"), `---\nname: ${name}\ndescription: Upstream name collision probe.\n---\n\n${marker}\n`);
  }
  const collision = json("skill", "list", "--json");
  assert(collision.warnings?.length, "Expected collision warnings for shared upstream names");
  for (const { name, hide, marker } of collisions) {
    const fixture = join(project, ".omp", "skills", name, "SKILL.md");
    const bare = collision.skills.find((skill) => skill.name === name);
    assert(bare?.hide === false && realpathSync(bare.filePath) === realpathSync(fixture), `The local ${name} did not win the bare name as a model-invoked entry`);
    const installed = collision.skills.find((skill) => skill.name !== name &&
      skill.filePath === join(expected.get(name).dir, "SKILL.md"));
    assert(installed?.hide === hide, `Installed ${name} alias missing from cache or has the wrong invocation mode`);
    assert(run("read", `skill://${name}`).stdout.includes(marker), `Bare ${name} did not resolve to the local fixture`);
    const viaAlias = run("read", `skill://${installed.name}`).stdout;
    const packagedText = skillBody(readFileSync(join(expected.get(name).dir, "SKILL.md"), "utf8")).trim();
    assert(viaAlias.includes(packagedText) && !viaAlias.includes(marker), `Installed ${name} alias did not resolve to leankit`);
    rmSync(join(project, ".omp", "skills", name), { recursive: true });
  }
  const asset = "skills/engineering/ask-leankit/PHASE-BOUNDARIES.md";
  const marker = "LeanKit same-version refresh probe.";
  appendFileSync(join(source, asset), `\n${marker}\n`);
  run("plugin", "marketplace", "update", "rizariaputrawira");
  assert(!readFileSync(join(cache, asset), "utf8").includes(marker), "Catalog update unexpectedly changed cached asset");
  run("plugin", "upgrade", "leankit@rizariaputrawira");
  assert(run("read", "skill://ask-leankit/PHASE-BOUNDARIES.md").stdout.includes(marker), "Named upgrade did not refresh URI asset");
  assert(bytesEqual(join(source, asset), join(cache, asset)), "Named upgrade did not refresh cached asset bytes");
  const hidden = [...expected.values()].filter((skill) => skill.hide).length;
  console.log(`${seen.size} skills loaded: ${hidden} user-invoked, ${seen.size - hidden} model-invoked. Core-only (${coreSeen.size}) and same-version refresh passed.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
