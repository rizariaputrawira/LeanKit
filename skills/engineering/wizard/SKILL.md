---
name: wizard
description: Script a wizard for human-only provisioning, credentials or CI secrets, dashboard setup, migration or cutover.
---

# Wizard

Script human-only procedures in bash. Copy [template.sh](template.sh); its immutable library above `STAGES` handles progress, confirmations, cross-platform URL opening (including WSL), hidden input, idempotent `.env` and `gh secret`/`gh variable` writes, and summary. Use scratch or `scripts/`; delete after one-off use. Commit only for a user-requested repeatable setup path.

## Process

### 1. Scope the procedure

Read repo first. Setup: `.env`, `.env.example`, `.env.*`, `README`, `docker-compose*`, framework config and `.github/workflows/*`; account for every `secrets.*` / `vars.*`. Transition: current/target states and irreversible actions. Confirm ordered stages with the human; each value needs a source, destination (`.env`, GitHub secret, both or neither) and visibility (secret/public).

### 2. Map each stage's journey

Give exact URL, clicks, source and destination (e.g. Dashboard → Developers → API keys → Reveal test key → copy). Check docs or ask if the UI/command is uncertain; never invent steps.

### 3. Author the wizard

Replace example stage with one focused `stage` per task in dependency order; screens clear each stage. Set `TOTAL_STAGES`. Use `say`/`step`, `open_url` before prompting, `ask`/`ask_secret` (hidden for secrets), `write_env` for persisted local values, `set_secret`/`set_var` for CI (secrets only where needed), `pause`/`confirm` with confirmation before irreversible actions. Leave the library unchanged.

### 4. Verify and hand off

Run `bash -n <script>`, `shellcheck` if available, and `chmod +x <script>`. No end-to-end run (browser/human input). Trace all captured values to agreed destinations, matching each `set_secret` name to `secrets.*` in CI. Give the run command; commit a requested repeatable wizard and link it from the README.
