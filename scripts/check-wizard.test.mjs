import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  chmodSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync,
  rmSync, statSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const template = readFileSync(new URL('../skills/engineering/wizard/template.sh', import.meta.url), 'utf8');
const marker = template.indexOf('\n# STAGES:');
assert.ok(marker >= 0, 'wizard library must end at the STAGES marker');
const library = template.slice(0, marker);
const secret = `private'"$value`;
const unsafeSaved = 'abc$def';
const original = '# Keep this\r\nTOKEN=old\r\nTOKEN_OTHER=keep\r\nTOKEN=duplicate\r\n';
const replacement = `TOKEN='private'\\''"$value'\n`;

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'mykit-wizard-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const file = join(cwd, '.env');
  function run(stage, status = 0, path = process.env.PATH) {
    const result = spawnSync('bash', ['--noprofile', '--norc', '-s', '--', secret], {
      cwd, env: { PATH: path, ENV_FILE: '.env' }, input: `${library}\n${stage}\n`, encoding: 'utf8', timeout: 5000,
    });
    assert.ifError(result.error);
    const output = result.stdout + result.stderr;
    assert.ok(!output.includes(secret), 'secret input was printed');
    assert.ok(!output.includes(unsafeSaved), 'unsafe saved value was printed');
    assert.equal(result.status, status, result.stderr);
    if (status !== 0) assert.doesNotMatch(output, /✓ wrote/);
    assert.deepEqual(readdirSync(cwd).filter((entry) => entry.startsWith('.wizard-env.')), []);
    return output;
  }
  return { cwd, file, run };
}

for (const prompt of ['ask', 'ask_secret']) {
  const ask = `${prompt} TOKEN "Token?"`;
  const warnUnsafe = /⚠[^\n]*\bTOKEN\b/g;

  for (const [label, eol] of [['LF', '\n'], ['CRLF', '\r\n']]) {
    const saved = `KEEP=unchanged${eol}TOKEN="${unsafeSaved}"${eol}`;

    test(`${prompt} retries after Enter on an unsafe ${label} default and saves the replacement`, (t) => {
      const { file, run } = fixture(t);
      writeFileSync(file, saved);
      const output = run(`${ask} <<< $'\\n'"$1"; write_env TOKEN "$TOKEN"`);
      assert.equal(output.match(warnUnsafe)?.length, 1);
      assert.equal(readFileSync(file, 'utf8'), `KEEP=unchanged${eol}${replacement}`);
    });

    test(`${prompt} preserves an unsafe ${label} default when Enter is followed by EOF`, (t) => {
      const { file, run } = fixture(t);
      writeFileSync(file, saved);
      const output = run(`TOKEN=untouched; rc=0; ${ask} <<< '' || rc=$?
        [[ "$TOKEN" == untouched && "$rc" == 1 ]] || exit 99; exit "$rc"`, 1);
      assert.equal(output.match(warnUnsafe)?.length, 1);
      assert.equal(readFileSync(file, 'utf8'), saved);
    });
  }

  test(`${prompt} keeps a safe CRLF default on Enter without a warning or retry`, (t) => {
    const { file, run } = fixture(t);
    writeFileSync(file, 'TOKEN="safe"\r\n');
    const output = run(`${ask} <<< ''; write_env TOKEN "$TOKEN"`);
    assert.doesNotMatch(output, /⚠/);
    assert.equal(readFileSync(file, 'utf8'), "TOKEN='safe'\n");
  });

  test(`${prompt} accepts blank for a missing key and distinguishes it from a saved empty value`, (t) => {
    const { file, run } = fixture(t);
    writeFileSync(file, 'KEEP=unchanged\n');
    const output = run(`
      rc=0; current=$(_existing TOKEN) || rc=$?
      [[ "$rc" == 1 && -z "$current" ]]
      ${ask} <<< ''; [[ -z "$TOKEN" ]]; write_env TOKEN "$TOKEN"
      printf 'TOKEN=\\n' >> "$ENV_FILE"
      current=$(_existing TOKEN); [[ -z "$current" ]]`);
    assert.doesNotMatch(output, /⚠/);
    assert.equal(readFileSync(file, 'utf8'), "KEEP=unchanged\nTOKEN=''\nTOKEN=\n");
  });

  test(`${prompt} leaves the value untouched on immediate EOF`, (t) => {
    const { run } = fixture(t);
    run(`TOKEN=untouched; rc=0; ${ask} < /dev/null || rc=$?
      [[ "$TOKEN" == untouched && "$rc" == 1 ]] || exit 99; exit "$rc"`, 1);
  });

  test(`${prompt} saves a nonempty replacement without a final newline`, (t) => {
    const { cwd, file, run } = fixture(t);
    writeFileSync(file, `TOKEN="${unsafeSaved}"\n`);
    writeFileSync(join(cwd, 'input'), secret);
    run(`${ask} < input; write_env TOKEN "$TOKEN"`);
    assert.equal(readFileSync(file, 'utf8'), replacement);
  });
}

test('creates a private file and round-trips the quoted value without printing it', (t) => {
  const { file, run } = fixture(t);
  run('umask 000; write_env TOKEN "$1"; [[ "$TOKEN" == "$1" && "$(_existing TOKEN)" == "$1" ]]');
  assert.equal(statSync(file).mode & 0o777, 0o600);
  assert.equal(readFileSync(file, 'utf8'), replacement);
});

test('replaces only the selected key, retains mode, and permits repeated writes when grep retains nothing', (t) => {
  const { file, run } = fixture(t);
  writeFileSync(file, original);
  chmodSync(file, 0o640);
  run('write_env TOKEN "$1"; write_env TOKEN "$1"');
  assert.equal(readFileSync(file, 'utf8'), '# Keep this\r\nTOKEN_OTHER=keep\r\n' + replacement);
  assert.equal(statSync(file).mode & 0o777, 0o640);
  writeFileSync(file, 'TOKEN=only\n');
  run('write_env TOKEN "$1"; write_env TOKEN "$1"');
  assert.equal(readFileSync(file, 'utf8'), replacement);
});

test('updates a regular symlink target without replacing the link', (t) => {
  const { cwd, file, run } = fixture(t);
  mkdirSync(join(cwd, 'target'));
  const target = join(cwd, 'target', 'local.env');
  writeFileSync(target, 'KEEP=unchanged\n');
  chmodSync(target, 0o660);
  symlinkSync('target/local.env', file);
  run('write_env TOKEN "$1"; [[ "$(_existing TOKEN)" == "$1" ]]');
  assert.equal(readlinkSync(file), 'target/local.env');
  assert.equal(readFileSync(target, 'utf8'), 'KEEP=unchanged\n' + replacement);
  assert.equal(statSync(target).mode & 0o777, 0o660);
  assert.deepEqual(readdirSync(join(cwd, 'target')), ['local.env']);
});

test('rejects a dangling symlink and a nonregular destination without replacing them', (t) => {
  const { cwd, file, run } = fixture(t);
  symlinkSync('missing.env', file);
  run('write_env TOKEN "$1"', 1);
  assert.deepEqual(readdirSync(cwd), ['.env']);
  assert.equal(readlinkSync(file), 'missing.env');
  rmSync(file);
  mkdirSync(file);
  run('write_env TOKEN "$1"', 1);
  assert.ok(statSync(file).isDirectory());
});

for (const [name, script, status] of [
  ['grep read error', 'printf "partial output\\n"; exit 2', 2],
  ['interrupted transaction', 'kill -TERM "$PPID"; exit 1', 143],
]) {
  test(`${name} leaves the original bytes and in-memory state unchanged`, (t) => {
    const { cwd, file, run } = fixture(t);
    writeFileSync(file, original);
    const bin = join(cwd, 'bin');
    mkdirSync(bin);
    writeFileSync(join(bin, 'grep'), `#!/usr/bin/env bash\n${script}\n`, { mode: 0o700 });
    run('TOKEN=unchanged; rc=0; write_env TOKEN "$1" || rc=$?; [[ "$TOKEN" == unchanged && ${#WRITTEN_ENV[@]} == 0 ]]; exit "$rc"',
      status, `${bin}:${process.env.PATH}`);
    assert.equal(readFileSync(file, 'utf8'), original);
  });
}
