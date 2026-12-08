# The canonical install block

This file is the source of truth for the install blocks in the [top-level README](../README.md). Docs pages link to the README rather than duplicating install commands.

Pick one installation route per harness. If switching, disable overlapping upstream or copied installs. The marketplace routes share this repo's Claude-compatible catalog. Hosted routes require access to the published GitHub repo. OMP is the tested runtime; the other adapters are documented routes, not runtime verification of this fork. If a host or version cannot load its marketplace adapter, use the directory route below.

## Oh My Pi (default, manual updates)

<canonical-block name="oh-my-pi">

From the `leankit` repository root:

```bash
omp plugin marketplace add "$PWD"
omp plugin install leankit@rizariaputrawira
```

Alternatively, if you can access the published repository:

```bash
omp plugin marketplace add rizariaputrawira/leankit
omp plugin install leankit@rizariaputrawira
```

Use one source, not both: they share the marketplace name `rizariaputrawira`. Start a new `omp` session after installation.

To refresh manually, update the catalog and then reinstall the cached plugin. A catalog update alone does not recopy a local install; the named upgrade reinstalls it even at the same version:

```bash
omp plugin marketplace update rizariaputrawira
omp plugin upgrade leankit@rizariaputrawira
```

In an existing OMP TUI, run `/reload-plugins` to reload the skills.

Run `omp skill list --json` to diagnose discovery. Each `filePath` should point to the leankit cache, not an upstream copy; `hide: true` is expected for user-invoked skills, including `setup-leankit`, `ask-leankit` and `egm`. If a bare name resolves to an overlapping installation, disable or remove that installation, reload, and inspect again.

</canonical-block>


## Claude Code

<canonical-block name="claude-code">

```bash
claude plugin marketplace add rizariaputrawira/leankit
claude plugin install leankit@rizariaputrawira
```

For third-party marketplaces, enable auto-updates in Claude Code if you want automatic refreshes.

</canonical-block>

## Codex

<canonical-block name="codex">

```bash
codex plugin marketplace add rizariaputrawira/leankit
codex plugin add leankit@rizariaputrawira
```

Refresh the marketplace catalog with `codex plugin marketplace upgrade rizariaputrawira`. This does not guarantee that an installed plugin refreshes automatically.

</canonical-block>

## GitHub Copilot (CLI and VS Code)

<canonical-block name="copilot">

```bash
copilot plugin marketplace add rizariaputrawira/leankit
copilot plugin install leankit@rizariaputrawira
```

Then, once, add to `~/.copilot/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "rizariaputrawira": { "source": { "source": "github", "repo": "rizariaputrawira/leankit" }, "autoUpdate": true }
  }
}
```

In VS Code, run **Chat: Install Plugin From Source** and enter `https://github.com/rizariaputrawira/leankit`. VS Code checks for updates daily by default.

</canonical-block>

## Gemini CLI

Gemini doesn't use the marketplace. Install each promoted bucket separately; `--path` takes one bucket.

<canonical-block name="gemini">

```bash
gemini skills install https://github.com/rizariaputrawira/leankit.git --path skills/engineering
gemini skills install https://github.com/rizariaputrawira/leankit.git --path skills/productivity
```

Re-run both commands to update.

</canonical-block>

## Local checkout or manual skill directories

<canonical-block name="local-directories">

From the consuming workspace, run:

```bash
npx skills@latest add "/absolute/path/to/leankit"
```

Choose the runner and skills when prompted. Use `-a <agent>` to select a runner, or `--copy` to install copies. Check the [same-scope dependency table](#single-skill-dependencies). To update, update the checkout and rerun the same add command for the same selection.

Alternatively, manually copy each complete skill directory you need from those listed in [the manifest](./.claude-plugin/plugin.json) to your active harness's supported skill location. Preserve each skill's directory name, assets, `agents/openai.yaml`, and notices. Do not overwrite an existing install from a different source.

</canonical-block>

The links in this block are relative to the README where it is published.

## Every other agent, or editable files (skills.sh)

<canonical-block name="other-agents">

```bash
npx skills@latest add rizariaputrawira/leankit -a <agent>  # cursor, opencode, devin, windsurf, amp, pi; omit -a to choose
```

When the installer asks which skills to take, include `setup-leankit` only for routes that need its configuration. To update, run `npx skills@latest update`, and re-run `add` to pick up new skills.

</canonical-block>

For selective installs, check [single-skill dependencies](../README.md#single-skill-dependencies).

Use the single-skill form when one skill is installed separately.

<canonical-block name="skills-sh-one-skill">

```bash
npx skills@latest add rizariaputrawira/leankit --skill=<name>
```

```bash
npx skills@latest update <name>
```

</canonical-block>

For separately installed entries, check [single-skill dependencies](../README.md#single-skill-dependencies).

`skills@latest` is the pinned spelling everywhere.
