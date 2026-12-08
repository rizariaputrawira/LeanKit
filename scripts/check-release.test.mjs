import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("..", import.meta.url));
const catalogPath = ".omp-plugin/marketplace.json";
const configPath = ".changeset/config.json";

function fixture(t) {
  const scratch = mkdtempSync(join(tmpdir(), "leankit-release-"));
  t.after(() => rmSync(scratch, { recursive: true, force: true }));
  const cwd = join(scratch, "repo");
  const home = join(scratch, "home");
  mkdirSync(home);
  // Do not inherit credentials, a global Git config, or the user's npm cache.
  const env = { PATH: process.env.PATH, HOME: home, GIT_CONFIG_NOSYSTEM: "1", npm_config_offline: "true" };
  const run = (command, ...args) => {
    const result = spawnSync(command, args, { cwd, env, encoding: "utf8", timeout: 60_000 });
    const output = `${command} ${args.join(" ")}\n${result.stdout}\n${result.stderr}`;
    if (result.error) throw new Error(output, { cause: result.error });
    assert.equal(result.status, 0, output);
    return result.stdout.trim();
  };
  const inputs = ["package.json", "package-lock.json", "CHANGELOG.md", catalogPath, configPath, "scripts/sync-plugin-version.mjs"];
  const { changelog } = JSON.parse(readFileSync(join(repo, configPath), "utf8"));
  const formatter = Array.isArray(changelog) ? changelog[0] : changelog;
  if (typeof formatter === "string" && formatter.startsWith(".")) inputs.push(join(".changeset", formatter));
  for (const path of inputs) {
    const target = join(cwd, path);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(repo, path), target);
  }
  symlinkSync(join(repo, "node_modules"), join(cwd, "node_modules"), "dir");
  run("git", "init", "--initial-branch=main");
  run("git", "config", "user.name", "Fixture Committer");
  run("git", "config", "user.email", "fixture-committer@example.test");
  run("git", "add", "--", ...inputs);
  run("git", "commit", "-m", "Baseline release inputs");
  return { cwd, run };
}

test("npm run version attributes an unpublished committed changeset and updates only release versions", (t) => {
  const { cwd, run } = fixture(t);
  const read = (path) => readFileSync(join(cwd, path), "utf8");
  const json = (path) => JSON.parse(read(path));
  const pkg = json("package.json");
  const beforeLock = json("package-lock.json");
  const beforeCatalog = json(catalogPath);
  const beforeChangelog = read("CHANGELOG.md");
  const oldHeadings = beforeChangelog.match(/^## .+$/gm);
  const oldSections = beforeChangelog.slice(beforeChangelog.indexOf(oldHeadings[0]));
  const [major, minor] = pkg.version.split(".");
  const nextMinor = `${major}.${Number(minor) + 1}.0`;

  const changeset = ".changeset/local-review.md";
  writeFileSync(join(cwd, changeset), '---\n"leankit": minor\n---\n\nLocal-only fixture: **keep the emphasis**.\n\nFollow-up with `code`.\n');
  run("git", "add", "--", changeset);
  run("git", "commit", "--author=Local [Reviewer] <local-reviewer@example.test>", "-m", "Add local changeset");
  const commit = run("git", "rev-parse", "HEAD");

  run("npm", "run", "version");

  const changelog = read("CHANGELOG.md");
  assert.deepEqual(changelog.match(/^## .+$/gm), [`## ${nextMinor}`, ...oldHeadings]);
  assert.ok(changelog.endsWith(oldSections), "historical changelog section changed");
  const release = changelog.slice(0, -oldSections.length);
  const link = `[${commit.slice(0, 12)}](${pkg.repository.url}/commit/${commit})`;
  assert.ok(release.includes(`- ${link} (Local \\[Reviewer\\]): Local-only fixture: **keep the emphasis**.\n\n  Follow-up with \`code\`.`), release);
  assert.doesNotMatch(release, /Fixture Committer|@example\.test/);
  assert.ok(!existsSync(join(cwd, changeset)), "released changeset was not consumed");

  assert.equal(json("package.json").version, nextMinor);
  const catalog = json(catalogPath);
  assert.deepEqual(catalog, { ...beforeCatalog, plugins: [{ ...beforeCatalog.plugins[0], version: nextMinor }] });
  assert.equal(read(catalogPath), `${JSON.stringify(catalog, null, 2)}\n`);
  const lock = json("package-lock.json");
  assert.equal(lock.version, nextMinor);
  assert.equal(lock.packages[""].version, nextMinor);
  lock.version = beforeLock.version;
  lock.packages[""].version = beforeLock.packages[""].version;
  assert.deepEqual(lock, beforeLock, "versioning changed the locked dependency graph");
});
