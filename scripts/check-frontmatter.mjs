// Parses every SKILL.md's frontmatter with `yaml`, the parser the `skills`
// installer uses, so a skill that would be skipped on install fails here first.
import { readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument } from "yaml";

const root = fileURLToPath(new URL("..", import.meta.url));

function* skillFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(path);
    else if (entry.name === "SKILL.md") yield path;
  }
}

const failures = [];
const names = new Set();
const paths = new Set();
const catalogPath = ".omp-plugin/marketplace.json";
let entries;
try {
  const { plugins } = JSON.parse(readFileSync(join(root, catalogPath), "utf8")) ?? {};
  if (!Array.isArray(plugins) || plugins.length !== 1 || plugins[0]?.name !== "leankit" || plugins[0]?.source !== "./") {
    throw new Error('expected exactly one plugin named leankit with source "./"');
  }
  if (!Array.isArray(plugins[0].skills)) throw new Error("expected plugins[0].skills array");
  entries = plugins[0].skills;
} catch (error) {
  failures.push(`${catalogPath}: ${error.message}`);
}
const listed = new Set();
for (const entry of entries ?? []) {
  if (listed.has(entry)) failures.push(`${catalogPath}: duplicate skill path ${entry}`);
  listed.add(entry);
}

for (const bucket of ["engineering", "productivity"]) {
for (const file of skillFiles(join(root, "skills", bucket))) {
  const where = relative(root, file);
  const skillPath = `./${relative(root, dirname(file)).split(sep).join("/")}`;
  paths.add(skillPath);
  const match = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    failures.push(`${where}: no frontmatter block`);
    continue;
  }
  const doc = parseDocument(match[1], { strict: true, uniqueKeys: true });
  if (doc.errors.length > 0) {
    failures.push(`${where}: ${doc.errors[0].message.split("\n")[0]}`);
    continue;
  }
  const data = doc.toJS();
  for (const key of ["name", "description"]) {
    if (typeof data?.[key] !== "string" || data[key].trim() === "") {
      failures.push(`${where}: missing \`${key}\``);
    }
  }
  if (typeof data?.name === "string") {
    if (data.name !== basename(dirname(file))) failures.push(`${where}: expected name ${basename(dirname(file))}`);
    if (names.has(data.name)) failures.push(`${where}: duplicate name ${data.name}`);
    names.add(data.name);
  }
  const hidden = data?.["disable-model-invocation"];
  if (Object.hasOwn(data ?? {}, "disable-model-invocation") && hidden !== true) {
    failures.push(`${where}: expected disable-model-invocation absent or boolean true`);
  }
  const metadata = join(dirname(file), "agents", "openai.yaml");
  const metadataWhere = relative(root, metadata);
  try {
    const metadataDoc = parseDocument(readFileSync(metadata, "utf8"), { strict: true, uniqueKeys: true });
    if (metadataDoc.errors.length) throw new Error(metadataDoc.errors[0].message.split("\n")[0]);
    const value = metadataDoc.toJS();
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("expected YAML mapping");
    if (hidden === true) {
      if (value.policy?.allow_implicit_invocation !== false) failures.push(`${metadataWhere}: expected policy.allow_implicit_invocation: false`);
    } else if (Object.hasOwn(value, "policy")) {
      failures.push(`${metadataWhere}: expected no policy key for model-invoked skill`);
    }
  } catch (error) {
    failures.push(`${metadataWhere}: expected valid metadata: ${error.message}`);
  }
}
}
if (entries) {
  for (const path of paths) if (!listed.has(path)) failures.push(`${catalogPath}: missing skill path ${path}`);
  for (const path of listed) if (!paths.has(path)) failures.push(`${catalogPath}: extra skill path ${path}`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  console.error(
    `\n${failures.length} skill metadata error(s). Quote any value containing ": " or starting with a YAML indicator character.`,
  );
  process.exit(1);
}
console.log("All skill metadata and catalog paths match.");
