#!/usr/bin/env node
import { createHash } from "node:crypto";
import { lstatSync, readFileSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
// https://github.com/mattpocock/skills/blob/d1478fcb140db0b93c0c8df17bcfd311844749d0/LICENSE
const mattDigest = "f1dd2c09108dde1a5f56097cee8461b3ea834499";
// https://github.com/humanlayer/skills/blob/4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329/LICENSE
const humanlayerDigest = "f7ad6f4a1d5ed9bbf0589c172c6360587d1530e3";
// https://github.com/google/elephant-goldfish-model/blob/76a453e766cc4c1db443304fce8d93254bb95dbd/LICENSE
const egmDigest = "d645695673349e3947e8e5ae42332d0ac3164cd7";

function fail(path, reason) {
  throw new Error(`${relative(repo, path)}: ${reason}`);
}

function regularFile(path) {
  let stat;
  try {
    stat = lstatSync(path);
  } catch (error) {
    if (error.code === "ENOENT") fail(path, "missing file");
    throw error;
  }
  if (!stat.isFile() || stat.size === 0) fail(path, "must be a nonempty regular file");
  return readFileSync(path);
}

function blobDigest(bytes) {
  return createHash("sha1").update(`blob ${bytes.length}\0`).update(bytes).digest("hex");
}

function checkDigest(path, digest) {
  const bytes = regularFile(path);
  if (blobDigest(bytes) !== digest) fail(path, "license digest does not match pinned source");
  return bytes;
}

function requireLink(source, name, path) {
  if (!source.includes(`](./${name})`)) fail(path, `missing direct link to ./${name}`);
}

try {
  const rootLicense = regularFile(join(repo, "LICENSE"));
  const matt = checkDigest(join(repo, "LICENSE.matt"), mattDigest);
  regularFile(join(repo, "NOTICE"));
  const expected = matt.toString("utf8").replace(
    "Copyright (c) 2026 Matt Pocock",
    "Copyright (c) 2026 rizariaputrawira",
  );
  if (!rootLicense.equals(Buffer.from(expected))) fail(join(repo, "LICENSE"), "differs from the MIT notice beyond the copyright line");

  const packagePath = join(repo, "package.json");
  const lockPath = join(repo, "package-lock.json");
  const catalogPath = join(repo, ".omp-plugin", "marketplace.json");
  const pkg = JSON.parse(regularFile(packagePath));
  const lock = JSON.parse(regularFile(lockPath));
  const { plugins } = JSON.parse(regularFile(catalogPath)) ?? {};
  if (!Array.isArray(plugins) || plugins.length !== 1 || plugins[0]?.name !== "leankit" || plugins[0]?.source !== "./") {
    fail(catalogPath, 'expected exactly one plugin named leankit with source "./"');
  }
  const { license: pluginLicense, skills } = plugins[0];
  if (!Array.isArray(skills)) fail(catalogPath, "expected plugins[0].skills array");
  const license = "MIT AND Apache-2.0";
  for (const [path, value] of [[packagePath, pkg.license], [lockPath, lock.packages[""].license], [catalogPath, pluginLicense]]) {
    if (value !== license) fail(path, `bundle license must be ${license}`);
  }
  for (const skill of skills) {
    const dir = join(repo, skill);
    const sourcesPath = join(dir, "SOURCES.md");
    const source = regularFile(sourcesPath).toString("utf8");
    requireLink(source, "LICENSE", sourcesPath);
    if (!regularFile(join(dir, "LICENSE")).equals(rootLicense)) fail(join(dir, "LICENSE"), "does not match root LICENSE");

    if (/Matt Pocock|mattpocock\/skills|\]\(\.\/LICENSE\.matt\)/i.test(source)) {
      requireLink(source, "LICENSE.matt", sourcesPath);
      if (!regularFile(join(dir, "LICENSE.matt")).equals(matt)) fail(join(dir, "LICENSE.matt"), "does not match root LICENSE.matt");
    }
    if (skill.replace(/^\.\//, "") === "skills/engineering/pr") {
      if (!/HumanLayer/i.test(source)) fail(sourcesPath, "missing HumanLayer attribution");
      requireLink(source, "LICENSE.humanlayer", sourcesPath);
      checkDigest(join(dir, "LICENSE.humanlayer"), humanlayerDigest);
    }
    if (skill.replace(/^\.\//, "").startsWith("skills/engineering/egm-")) {
      requireLink(source, "LICENSE.egm", sourcesPath);
      checkDigest(join(dir, "LICENSE.egm"), egmDigest);
      const pinned = "https://github.com/google/elephant-goldfish-model/blob/76a453e766cc4c1db443304fce8d93254bb95dbd/";
      const files = [];
      for (const line of source.split("\n")) {
        const row = /^\| \[[^\]]+\]\(\.\/([A-Za-z0-9][A-Za-z0-9._-]*)\) \| ([^|]*)\|/.exec(line);
        if (row && row[2].includes(pinned)) files.push(row[1]);
      }
      if (!files.includes("SKILL.md")) fail(sourcesPath, "missing pinned Elephant-Goldfish source for SKILL.md");
      for (const file of files) {
        const path = join(dir, file);
        const text = regularFile(path).toString("utf8");
        let hasNotice;
        if (file === "RUBRICS.json") {
          let rubric;
          try {
            rubric = JSON.parse(text);
          } catch {
            fail(path, "invalid JSON");
          }
          hasNotice = typeof rubric?.notice === "string" && rubric.notice.startsWith("Modified for leankit from");
        } else {
          hasNotice = text.split("\n", 12).some(line => line.startsWith("> Modified for leankit from"));
        }
        if (!hasNotice) fail(path, "missing prominent Elephant-Goldfish modification notice");
      }
    }
    for (const match of source.matchAll(/\]\(([^)\s]*LICENSE[^)\s]*)\)/g)) {
      const target = match[1];
      if (/^[a-z][a-z\d+.-]*:/i.test(target)) continue;
      if (!/^\.\/LICENSE[^/]*$/.test(target) || basename(target) !== target.slice(2)) {
        fail(sourcesPath, `license link must point to a sibling file: ${target}`);
      }
      regularFile(join(dir, target));
    }
  }
  console.log(`Checked notices for ${skills.length} packages`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
