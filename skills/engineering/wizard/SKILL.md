---
name: wizard
description: Script a wizard for human-only provisioning, credentials or CI secrets, dashboard setup, migration or cutover.
---

# Wizard

Script human-only procedures in bash. Copy [template.sh](template.sh); its immutable library above `STAGES` handles progress, confirmations, cross-platform URL opening, hidden input, `.env` and GitHub writes, and summary. Use scratch or `scripts/`; delete after one-off use. Commit only with explicit authorization.

## Process

### 1. Scope the procedure

For setup, use env examples, README, Compose/framework config and relevant CI references. Inspect only key names from populated env files, never values. Exclude host-provided tokens and unrelated workflows. For transitions, establish current/target states and irreversible actions. Confirm stages, value sources, allowed destinations and secret/public visibility.

### 2. Map each stage's journey

Give exact URL, clicks, source and destination (e.g. Dashboard → Developers → API keys → Reveal test key → copy). Check docs or ask if the UI/command is uncertain; never invent steps.

### 3. Author the wizard

Replace the example with one focused `stage` per task in dependency order; set `TOTAL_STAGES`. Use `say`/`step`, open relevant URLs before prompting, and use `ask_secret` for secrets. `write_env` only goes to agreed local storage; `set_secret` uses stdin for CI secrets and `set_var` sets public CI variables. Use `ENV_FILE=/dev/null` on CI-only prompts to skip local lookup; never write CI-only secrets to disk. Use both helpers only for explicitly shared values. Confirm irreversible actions. Leave the library unchanged.

### 4. Verify and hand off

Run `bash -n <script>`, `shellcheck` if available, and `chmod +x <script>`. Do not run the browser wizard. Trace values to agreed destinations and match `set_secret` names to `secrets.*` in the relevant workflows. Give the run command; commit or add a README link only with explicit authorization.
