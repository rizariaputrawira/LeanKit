# The canonical install block

This file is the source of truth for the install blocks in the [top-level README](../README.md). Docs pages link to the README rather than duplicating install commands.

Pick one installation route per harness. If switching, disable overlapping upstream or copied installs. Only OMP uses [the marketplace catalog](../.omp-plugin/marketplace.json). Hosted routes require access to the published GitHub repo. OMP is the tested runtime. Gemini installs the two buckets directly. For Claude Code, Codex, GitHub Copilot and other hosts, use the complete skill directories or `skills.sh`.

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

To refresh manually, update the catalog and then reinstall the cached plugin. Use the same sequence for existing installs moving to the OMP-native catalog. A catalog update alone does not recopy a local install; the named upgrade reinstalls it even at the same version:

```bash
omp plugin marketplace update rizariaputrawira
omp plugin upgrade leankit@rizariaputrawira
```

In an existing OMP TUI, run `/reload-plugins` to reload the skills.

Run `omp skill list --json` to diagnose discovery. Each `filePath` should point to the leankit cache, not an upstream copy. Expect `hide: true` for `setup-leankit` and `ask-leankit`, and `hide: false` for model-invoked `egm-protocol`. If a bare name resolves to an overlapping installation, disable or remove the overlap, reload, and inspect again.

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

Alternatively, manually copy each complete skill directory you need from those listed in [the OMP catalog](./.omp-plugin/marketplace.json) to your active harness's supported skill location. Preserve each skill's directory name, assets, `agents/openai.yaml`, and notices. Do not overwrite an existing install from a different source.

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

For engineering planning and review, use plain-language requests such as “Review `design.md`” or “Plan the API migration”. The nine named Elephant-Goldfish commands are retired. Use the [13-skill core and conditional dependencies](../README.md#single-skill-dependencies) for selective installation. Skills-only installation has no OMP review adapter; use the full plugin with matching skill and adapter versions for live OMP review.
