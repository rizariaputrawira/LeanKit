import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parseDocument } from "yaml";

export const coreSkills = Object.freeze([
  "ask-leankit", "egm", "egm-protocol", "grilling", "grill-with-docs", "domain-modeling",
  "codebase-design", "tdd", "code-review", "diagnosing-bugs", "implement", "pr", "handoff", "setup-leankit",
]);

const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

export function skillBody(text) {
  return text.replace(frontmatter, "");
}

export function* skillFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(path);
    else if (entry.name === "SKILL.md") yield path;
  }
}

export function readSkillMetadata(file) {
  try {
    const match = readFileSync(file, "utf8").match(frontmatter);
    if (!match) throw new Error("no frontmatter block");
    const doc = parseDocument(match[1], { strict: true, uniqueKeys: true });
    if (doc.errors.length) throw new Error(doc.errors[0].message.split("\n")[0]);
    const data = doc.toJS();
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("expected YAML mapping");
    return data;
  } catch (error) {
    throw new Error(`${file}: ${error.message}`, { cause: error });
  }
}
