#!/usr/bin/env node
// Copies package.json's version into the OMP marketplace entry.
// Runs as part of `npm run version`, immediately after `changeset version`.
// With --check it changes nothing and exits 1 if the two versions differ.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = ".omp-plugin/marketplace.json";
const catalogFile = join(repo, catalogPath);

const { version } = JSON.parse(readFileSync(join(repo, "package.json"), "utf8"));
let catalog;
try {
  catalog = JSON.parse(readFileSync(catalogFile, "utf8"));
} catch (error) {
  console.error(`${catalogPath}: ${error.message}`);
  process.exit(1);
}
const plugins = catalog?.plugins;
if (!Array.isArray(plugins) || plugins.length !== 1 || plugins[0]?.name !== "leankit" ||
    plugins[0]?.source !== "./" || typeof plugins[0]?.version !== "string") {
  console.error(`${catalogPath}: expected exactly one plugin named leankit with source "./" and a string version`);
  process.exit(1);
}
const [plugin] = plugins;
const previousVersion = plugin.version;

if (previousVersion === version) {
  console.log(`${catalogPath} version is ${version} (already in sync)`);
  process.exit(0);
}

if (process.argv.includes("--check")) {
  console.error(
    `${catalogPath} version is ${previousVersion}, package.json is ${version}. Run \`node scripts/sync-plugin-version.mjs\`.`,
  );
  process.exit(1);
}

plugin.version = version;
writeFileSync(catalogFile, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`${catalogPath} version ${previousVersion} -> ${version}`);
