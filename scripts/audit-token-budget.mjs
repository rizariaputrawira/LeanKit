import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual, parseArgs } from "node:util";
import GithubSlugger from "github-slugger";
import MarkdownIt from "markdown-it";
import { coreSkills, readSkillMetadata, skillBody, skillFiles } from "./skill-metadata.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const catalog = ".omp-plugin/marketplace.json";
const eng = "skills/engineering";
const protocol = `${eng}/egm-protocol`;
const planningPath = `${protocol}/PLANNING.md`;
const integrated = [planningPath, `${protocol}/EXECUTION.md`, `${protocol}/WHOLE-SPEC.md`];
const protocolCompanions = ["ARTIFACTS", "REVIEWERS", "RESOLUTION", "DEEP-REVIEW"].map((name) => `${protocol}/${name}.md`);
const protocolEntry = `${protocol}/SKILL.md`;
const protocolSources = `${protocol}/SOURCES.md`;
const comparison = [
  ...integrated, protocolEntry, ...protocolCompanions,
  ...["ask-leankit", "code-review", "tdd"].map((name) => `${eng}/${name}/SKILL.md`),
  "skills/productivity/grilling/SKILL.md",
].sort();
const hotspots = ["ask-leankit", "code-review", "egm-protocol"];
const smellPath = `${eng}/code-review/SMELL-BASELINE.md`;
const markdown = new MarkdownIt();
// Inspect the decoded Markdown token destination, not a URL repaired by the renderer.
markdown.normalizeLink = (url) => url;
markdown.validateLink = () => true;
const documents = new Map();
const isMd = (path) => extname(path).toLowerCase() === ".md";
const isProtected = (name) => /^(?:LICENSE.*|NOTICE|SOURCES\.md)$/.test(name);
const where = (path) => relative(root, path).split(sep).join("/");
const within = (parent, child) => {
  const path = relative(parent, child);
  return path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path);
};
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const size = (bytes) => ({ bytes, approxTokens: Math.ceil(bytes / 4) });
const sum = (numbers) => numbers.reduce((total, n) => total + n, 0);
const assert = (condition, message) => { if (!condition) throw new Error(message); };

function* files(dir) {
  const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : Number(a.name > b.name));
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (entry.isFile()) yield [path, entry.name];
    else if (isMd(path) || isProtected(entry.name)) throw new Error(`${where(path)}: expected a regular shipped file`);
  }
}

function headingText(tokens) {
  return (tokens ?? []).map((token) => {
    if (token.type === "text" || token.type === "code_inline") return token.content;
    if (token.type === "softbreak" || token.type === "hardbreak") return " ";
    return token.type === "image" ? headingText(token.children) : "";
  }).join("");
}

function document(path) {
  if (documents.has(path)) return documents.get(path);
  const tokens = markdown.parse(skillBody(readFileSync(path, "utf8")), {});
  const slugger = new GithubSlugger();
  const anchors = new Set();
  const links = [];
  function collect(tokens) {
    for (const token of tokens) {
      if (token.type === "link_open") links.push(token.attrGet("href"));
      if (token.type === "image") links.push(token.attrGet("src"));
      if (token.children) collect(token.children);
    }
  }
  tokens.forEach((token, index) => {
    if (token.type === "heading_open") anchors.add(slugger.slug(headingText(tokens[index + 1].children)));
  });
  collect(tokens);
  const parsed = { anchors, links };
  documents.set(path, parsed);
  return parsed;
}

function validateLinks(path, skillDir) {
  for (const link of document(path).links) {
    if (/^(?:\/|[a-z][a-z\d+.-]*:)/i.test(link)) continue;
    try {
      const hash = link.indexOf("#");
      const beforeHash = hash < 0 ? link : link.slice(0, hash);
      const query = beforeHash.indexOf("?");
      const dest = decodeURIComponent(query < 0 ? beforeHash : beforeHash.slice(0, query));
      if (query >= 0) decodeURIComponent(beforeHash.slice(query + 1));
      const anchor = hash < 0 ? "" : decodeURIComponent(link.slice(hash + 1));
      let target = dest ? resolve(dirname(path), dest) : path;
      assert(!skillDir || within(skillDir, target), "runtime link escapes the installed skill");
      assert(existsSync(target), "target does not exist");
      target = realpathSync(target);
      assert(!skillDir || within(realpathSync(skillDir), target), "runtime link escapes the installed skill");
      if (!anchor) continue;
      if (statSync(target).isDirectory()) target = join(target, "README.md");
      if (isMd(target)) assert(document(target).anchors.has(anchor), `heading #${anchor} does not exist`);
    } catch (error) {
      throw new Error(`${where(path)}: ${JSON.stringify(link)}: ${error.message}`, { cause: error });
    }
  }
}

function validateScript(name) {
  const result = spawnSync(process.execPath, [join(root, "scripts", `${name}.mjs`)], { encoding: "utf8" });
  assert(result.status === 0, result.stderr?.trim() || result.error?.message || `${name}: exit ${result.status}`);
}

function measure(check) {
  validateScript("check-frontmatter");
  validateScript("check-notices");
  const entries = JSON.parse(readFileSync(join(root, catalog), "utf8")).plugins[0].skills.slice().sort();
  assert(new Set(coreSkills).size === coreSkills.length, "scripts/skill-metadata.mjs: duplicate core skill name");
  const available = new Set(skillFiles(join(root, "skills")));
  const skills = [];
  const markdownFiles = {};
  const protectedFiles = {};
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (entry.isFile() && isProtected(entry.name)) protectedFiles[entry.name] = sha256(readFileSync(join(root, entry.name)));
  }
  for (const entry of entries) {
    const dir = join(root, entry);
    const file = join(dir, "SKILL.md");
    assert(available.has(file), `${entry}: not a shipped skill directory`);
    const data = readSkillMetadata(file);
    let bytes = 0;
    let markdownCount = 0;
    for (const [path, name] of files(dir)) {
      if (!isMd(path) && !isProtected(name)) continue;
      const content = readFileSync(path);
      const key = where(path);
      if (isProtected(name)) protectedFiles[key] = sha256(content);
      if (!isMd(path)) continue;
      validateLinks(path, dir);
      markdownFiles[key] = size(content.length);
      bytes += content.length;
      markdownCount++;
    }
    skills.push({ name: data.name, path: where(dir), core: coreSkills.includes(data.name),
      userOnly: data["disable-model-invocation"] === true, descriptionChars: [...data.description].length,
      markdownCount, ...size(bytes) });
  }
  for (const name of coreSkills) assert(skills.some((skill) => skill.name === name), `${catalog}: unknown core skill ${name}`);
  for (const file of ["README.md", "skills/engineering/README.md", "skills/productivity/README.md"]) validateLinks(join(root, file));
  for (const bucket of ["engineering", "productivity"]) {
    for (const [path] of files(join(root, "docs", bucket))) if (isMd(path)) validateLinks(path);
  }
  for (const file of comparison) assert(Object.hasOwn(markdownFiles, file), `${file}: missing comparison asset`);
  assert(!check || Object.hasOwn(markdownFiles, smellPath), `${smellPath}: required for budget enforcement`);
  const bytesOf = (path) => markdownFiles[path]?.bytes ?? 0;
  const directories = Object.fromEntries(hotspots.map((name) => {
    const skill = skills.find((item) => item.name === name);
    const entryBytes = bytesOf(`${skill.path}/SKILL.md`);
    return [name, { ...size(skill.bytes), markdownCount: skill.markdownCount, entryBytes }];
  }));
  const codeReviewSources = bytesOf(`${eng}/code-review/SOURCES.md`);
  const integratedBytes = sum(integrated.map(bytesOf));
  const protocolCompanionBytes = sum(protocolCompanions.map(bytesOf));
  const protocolSharedBytes = bytesOf(protocolEntry) + protocolCompanionBytes + bytesOf(protocolSources);
  const totals = {
    skills: skills.length, markdownCount: Object.keys(markdownFiles).length, ...size(sum(skills.map((skill) => skill.bytes))),
    descriptionChars: sum(skills.map((skill) => skill.descriptionChars)),
    coreDescriptionChars: sum(skills.filter((skill) => skill.core).map((skill) => skill.descriptionChars)),
    discoverableDescriptionChars: sum(skills.filter((skill) => !skill.userOnly).map((skill) => skill.descriptionChars)),
    comparisonBytes: sum(comparison.map(bytesOf)),
    askEntryBytes: directories["ask-leankit"].entryBytes, egmEntryBytes: bytesOf(planningPath),
    integratedBytes, protocolSharedBytes, protocolCompanionBytes,
    codeReviewRouteBytes: directories["code-review"].entryBytes + bytesOf(smellPath),
    remainderBytes: sum(skills.filter((skill) => !hotspots.includes(skill.name)).map((skill) => skill.bytes)) +
      directories["egm-protocol"].bytes - integratedBytes - protocolSharedBytes,
    remainderCeiling: 255000 - 19500 - 25000 - 13000 - 6500 - codeReviewSources,
  };
  return { version: 1, coreSkills, comparison, skills, markdownFiles, protectedFiles,
    userOnly: skills.filter((skill) => skill.userOnly).map((skill) => skill.name), directories, totals };
}

function compare(file, report) {
  try {
    const before = JSON.parse(readFileSync(file, "utf8"));
    const { totals } = report;
    assert(before?.version === report.version && isDeepStrictEqual(before.comparison, comparison) &&
      isDeepStrictEqual(before.coreSkills, coreSkills), "incompatible version, comparison paths or core skills");
    assert(Object.keys(totals).every((key) => Number.isSafeInteger(before.totals?.[key]) && before.totals[key] >= 0), "invalid aggregate totals");
    assert(Array.isArray(before.skills) && before.skills.length === before.totals.skills && before.skills.every((skill) =>
      typeof skill?.name === "string" && typeof skill.path === "string" && typeof skill.userOnly === "boolean" &&
      typeof skill.core === "boolean" && Number.isSafeInteger(skill.descriptionChars) && skill.descriptionChars > 0), "invalid skill records");
    assert(new Set(before.skills.map((skill) => skill.path)).size === before.skills.length &&
      new Set(before.skills.map((skill) => skill.name)).size === before.skills.length &&
      before.skills.every((skill) => skill.core === coreSkills.includes(skill.name)) &&
      before.skills.filter((skill) => skill.core).length === coreSkills.length, "invalid baseline skill identities");
    for (const [key, select] of [
      ["descriptionChars", () => true],
      ["coreDescriptionChars", (skill) => skill.core],
      ["discoverableDescriptionChars", (skill) => !skill.userOnly],
    ]) assert(before.totals[key] === sum(before.skills.filter(select).map((skill) => skill.descriptionChars)), `invalid ${key} total`);
    assert(isDeepStrictEqual(before.userOnly, before.skills.filter((skill) => skill.userOnly).map((skill) => skill.name)), "invalid user-only names");
    assert(before.protectedFiles && typeof before.protectedFiles === "object" && !Array.isArray(before.protectedFiles) &&
      Object.keys(before.protectedFiles).length > 0 && Object.values(before.protectedFiles).every((digest) => typeof digest === "string" && /^[a-f0-9]{64}$/.test(digest)), "invalid protected SHA-256 inventory");
    assert(comparison.every((path) => Number.isSafeInteger(before.markdownFiles?.[path]?.bytes) && before.markdownFiles[path].bytes > 0) &&
      sum(comparison.map((path) => before.markdownFiles[path].bytes)) === before.totals.comparisonBytes, "invalid comparison inventory");
    for (const key of ["descriptionChars", "coreDescriptionChars", "comparisonBytes", "askEntryBytes", "egmEntryBytes"]) assert(before.totals[key] > 0, `invalid ${key} denominator`);
    assert(before.totals.askEntryBytes === before.markdownFiles[`${eng}/ask-leankit/SKILL.md`].bytes &&
      before.totals.egmEntryBytes === before.markdownFiles[planningPath].bytes, "invalid entry totals");
    return before;
  } catch (error) {
    throw new Error(`${file}: ${error.message}`, { cause: error });
  }
}

function budgets(report, before) {
  const { totals, directories, skills } = report;
  const violations = [];
  const cap = (label, value, limit) => { if (value > limit) violations.push(`${label}: ${value} exceeds ${limit}`); };
  for (const skill of skills) cap(`${skill.path}/SKILL.md description code points`, skill.descriptionChars, 120);
  cap("all description code points", totals.descriptionChars, 2200);
  cap("core description code points", totals.coreDescriptionChars, 950);
  cap("all shipped Markdown bytes", totals.bytes, 255000);
  cap("fixed comparison bytes", totals.comparisonBytes, 62000);
  cap("ask-leankit directory bytes", directories["ask-leankit"].bytes, 13000);
  cap("ask-leankit/SKILL.md bytes", totals.askEntryBytes, 9000);
  cap("egm-protocol integrated trilogy bytes", totals.integratedBytes, 19500);
  cap("egm-protocol/PLANNING.md bytes", totals.egmEntryBytes, 9500);
  cap("egm-protocol shared Markdown bytes", totals.protocolSharedBytes, 25000);
  cap("egm-protocol four companions bytes", totals.protocolCompanionBytes, 22000);
  cap("code-review entry and smell bytes", totals.codeReviewRouteBytes, 6500);
  cap("remaining skill Markdown bytes", totals.remainderBytes, totals.remainderCeiling);
  if (!before) return violations;
  const reductions = { descriptionChars: 45, coreDescriptionChars: 60, comparisonBytes: 35, askEntryBytes: 35, egmEntryBytes: 35 };
  for (const [key, percent] of Object.entries(reductions)) {
    if (100 * totals[key] > (100 - percent) * before.totals[key]) violations.push(`${key}: ${before.totals[key]} → ${totals[key]} falls short of ${percent}% reduction`);
  }
  const prior = new Map(before.skills.map((skill) => [skill.path, skill]));
  for (const { name, path, userOnly } of skills) {
    const old = prior.get(path);
    if (!old || old.name !== name || old.userOnly !== userOnly) violations.push(`${path}: skill or invocation identity changed`);
    prior.delete(path);
  }
  for (const path of prior.keys()) violations.push(`${path}: skill identity removed`);
  for (const path of new Set([...Object.keys(before.protectedFiles), ...Object.keys(report.protectedFiles)])) {
    if (before.protectedFiles[path] !== report.protectedFiles[path]) violations.push(`${path}: protected path or SHA-256 changed`);
  }
  return violations;
}

try {
  const { values } = parseArgs({ options: { json: { type: "boolean" }, check: { type: "boolean" }, baseline: { type: "string" } } });
  const report = measure(values.check);
  const before = values.baseline === undefined ? null : compare(values.baseline, report);
  const violations = budgets(report, before);
  const deltas = before && Object.fromEntries(Object.entries(report.totals).map(([key, value]) => [key, value - before.totals[key]]));
  const handoff = { skills: 37, markdownCount: 103, descriptionChars: 4355, bytes: 390534, comparisonBytes: 100657 };
  const handoffDeltas = Object.fromEntries(Object.entries(handoff).map(([key, value]) => [key, (before ?? report).totals[key] - value]));
  if (values.json) console.log(JSON.stringify({ ...report, handoffDeltas, deltas, violations }, null, 2));
  else {
    for (const [file, { bytes, approxTokens }] of Object.entries(report.markdownFiles)) console.log(`${bytes} B (~${approxTokens} tokens)  ${file}`);
    console.log(JSON.stringify({ skills: report.skills, directories: report.directories, totals: report.totals, handoffDeltas, deltas }, null, 2));
    if (!values.check && violations.length) console.log(violations.join("\n"));
  }
  if (values.check && violations.length) throw new Error(violations.join("\n"));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
