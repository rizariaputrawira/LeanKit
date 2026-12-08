const { execFileSync } = require("node:child_process");
const { resolve } = require("node:path");
const { default: builtin } = require("@changesets/cli/changelog");
const { repository } = require("../package.json");

const repo = resolve(__dirname, "..");

async function getReleaseLine(changeset, type) {
  const { commit } = changeset;
  if (!commit) return builtin.getReleaseLine(changeset, type);

  let author;
  try {
    author = execFileSync("git", ["show", "-s", "--format=%an", commit, "--"], {
      cwd: repo,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  } catch (cause) {
    throw new Error(`Could not read Git author for changeset commit ${commit}`, { cause });
  }
  if (!author) throw new Error(`Missing Git author for changeset commit ${commit}`);

  // CommonMark permits backslash escapes for all ASCII punctuation.
  const escapedAuthor = author.replace(/[\x21-\x2f\x3a-\x40\x5b-\x60\x7b-\x7e]/g, "\\$&");
  const line = await builtin.getReleaseLine({ ...changeset, commit: undefined }, type);
  return `- [${commit.slice(0, 12)}](${repository.url}/commit/${commit}) (${escapedAuthor}): ${line.slice(2)}`;
}

module.exports = { getReleaseLine, getDependencyReleaseLine: builtin.getDependencyReleaseLine };
