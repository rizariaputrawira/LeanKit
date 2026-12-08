import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readlinkSync,
  realpathSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./link-skills.sh', import.meta.url));
const repo = realpathSync(fileURLToPath(new URL('..', import.meta.url)));
const sourceDirs = ['skills/engineering/tdd', 'skills/productivity/grilling'];
const sentinel = 'independent work\n';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'leankit-link-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const home = join(root, 'home');
  mkdirSync(home);
  return { root, home, first: join(home, '.claude'), second: join(home, '.agents', 'skills') };
}

function copyLinker(root) {
  const checkout = join(root, 'checkout');
  const copy = join(checkout, 'scripts', 'link-skills.sh');
  mkdirSync(join(checkout, 'scripts'), { recursive: true });
  copyFileSync(script, copy);
  return { checkout, copy };
}

function run(home, path = script, env = {}) {
  return spawnSync('bash', [path], { env: { ...process.env, HOME: home, ...env }, encoding: 'utf8' });
}

function assertConflict(result, path) {
  assert.ifError(result.error);
  assert.equal(result.status, 1, result.stderr);
  assert.ok(result.stderr.includes(path), result.stderr);
  assert.match(result.stderr, /Move the conflicting path aside/);
}

for (const kind of ['file', 'directory', 'foreign symlink', 'dangling symlink']) {
  test(`a ${kind} in the second destination leaves both installs untouched`, (t) => {
    const { root, home, first, second } = fixture(t);
    const target = join(second, 'tdd');
    mkdirSync(second, { recursive: true });
    let bytesPath = target;
    let linkValue;
    if (kind === 'directory') {
      mkdirSync(target);
      bytesPath = join(target, 'sentinel');
    } else if (kind.endsWith('symlink')) {
      linkValue = join(root, 'other-checkout', 'tdd');
      if (kind === 'foreign symlink') {
        mkdirSync(linkValue, { recursive: true });
        bytesPath = join(linkValue, 'sentinel');
      }
      symlinkSync(linkValue, target);
    }
    if (kind !== 'dangling symlink') writeFileSync(bytesPath, sentinel);
    const before = lstatSync(target, { bigint: true });

    assertConflict(run(home), target);
    const after = lstatSync(target, { bigint: true });
    assert.equal(after.ino, before.ino);
    assert.equal(after.ctimeNs, before.ctimeNs);
    if (linkValue) assert.equal(readlinkSync(target), linkValue);
    if (kind !== 'dangling symlink') assert.equal(readFileSync(bytesPath, 'utf8'), sentinel);
    assert.throws(() => lstatSync(first), { code: 'ENOENT' });
  });
}

test('a symlinked parent into the checkout prevents all writes', (t) => {
  const { root, home, first, second } = fixture(t);
  const { checkout, copy } = copyLinker(root);
  for (const source of sourceDirs) {
    const dir = join(checkout, source);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'SKILL.md'), sentinel);
  }
  symlinkSync(checkout, join(home, '.agents'));

  assertConflict(run(home, copy), second);
  assert.throws(() => lstatSync(first), { code: 'ENOENT' });
  assert.throws(() => lstatSync(join(checkout, 'skills', 'tdd')), { code: 'ENOENT' });
  assert.throws(() => lstatSync(join(checkout, 'skills', 'grilling')), { code: 'ENOENT' });
});

for (const [scenario, diagnostic] of [
  ['one missing bucket', /skill discovery failed/],
  ['two empty buckets', /no SKILL\.md files found/],
]) {
  test(`${scenario} fails before creating either destination`, (t) => {
    const { root, home, first } = fixture(t);
    const { checkout, copy } = copyLinker(root);
    if (scenario === 'one missing bucket') {
      const dir = join(checkout, sourceDirs[0]);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'SKILL.md'), sentinel);
    } else {
      mkdirSync(join(checkout, 'skills', 'engineering'), { recursive: true });
      mkdirSync(join(checkout, 'skills', 'productivity'));
    }

    const result = run(home, copy);
    assert.ifError(result.error);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, diagnostic);
    assert.equal(result.stdout, '');
    assert.throws(() => lstatSync(first), { code: 'ENOENT' });
    assert.throws(() => lstatSync(join(home, '.agents')), { code: 'ENOENT' });
  });
}

test('an unusable second destination is rejected before creating the first', (t) => {
  const { home, first, second } = fixture(t);
  mkdirSync(join(home, '.agents'));
  writeFileSync(second, sentinel);

  assertConflict(run(home), second);
  assert.equal(readFileSync(second, 'utf8'), sentinel);
  assert.throws(() => lstatSync(first), { code: 'ENOENT' });
});

test('clean installs link both buckets and a repeat preserves the links', (t) => {
  const { home, first, second } = fixture(t);
  const initial = run(home);
  assert.equal(initial.status, 0, initial.stderr);
  const links = [join(first, 'skills'), second].flatMap((dest) => sourceDirs.map((source) => {
    const target = join(dest, source.split('/').at(-1));
    assert.equal(realpathSync(target), join(repo, source));
    return [target, readlinkSync(target), lstatSync(target, { bigint: true }).ctimeNs];
  }));

  const repeat = run(home);
  assert.equal(repeat.status, 0, repeat.stderr);
  assert.equal(repeat.stdout, '');
  for (const [target, value, changed] of links) {
    assert.equal(readlinkSync(target), value);
    assert.equal(lstatSync(target, { bigint: true }).ctimeNs, changed);
  }
});

test('a directory appearing during apply is not replaced or written into', (t) => {
  const { root, home, first } = fixture(t);
  const bin = join(root, 'bin');
  mkdirSync(bin);
  writeFileSync(join(bin, 'ln'), `#!/bin/bash
set -eu
target="\${!#}"
if [[ "$target" == */tdd ]]; then
  mkdir -- "$target"
  printf 'race\\n' > "$target/sentinel"
fi
PATH="$ORIGINAL_PATH" exec ln "$@"
`, { mode: 0o755 });
  const target = join(first, 'skills', 'tdd');

  assertConflict(run(home, script, { PATH: `${bin}:${process.env.PATH}`, ORIGINAL_PATH: process.env.PATH }), target);
  assert.equal(readFileSync(join(target, 'sentinel'), 'utf8'), 'race\n');
  assert.throws(() => lstatSync(join(target, 'tdd')), { code: 'ENOENT' });
});
