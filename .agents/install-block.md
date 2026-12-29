# The canonical install blocks

Copy these blocks verbatim into the [top-level README](../README.md). Guides link there rather than duplicating commands. Lead with the interactive installer and its local alternative. Lead with the checkout only inside the Oh My Pi disclosure.

## Interactive install

<canonical-block name="interactive-install">

**After the repository moves to rizariaputrawira/mykit:**

```bash
npx skills@latest add rizariaputrawira/mykit
```

**From a local checkout, including before the move:**

```bash
npx skills@latest add "/absolute/path/to/mykit"
```

Substitute the actual absolute checkout path, whatever the folder is named. The installer prompts you to choose your harness and skills. Pick one installation route per harness.

</canonical-block>

## Selective installs

<canonical-block name="selective-install">

Use `--skill=<name>` with either installer source to select a skill by name, `-a <agent>` to select a harness, or `--copy` to install copies. To update hosted installs, use `npx skills@latest update` and rerun `add` to pick up new skills. To update from a checkout, update the checkout and rerun `add` with the same selection.

</canonical-block>

## Local checkout or manual skill directories

<canonical-block name="local-directories">

If your harness does not use the interactive installer, copy or link each complete skill directory into the harness's supported location. Keep its directory name, companion files, `agents/openai.yaml` and notices. To update copies, replace them from an updated checkout. Do not overwrite an install from a different source.

</canonical-block>

## Gemini CLI

<canonical-block name="gemini">

After the repository moves, install each bucket separately:

```bash
gemini skills install https://github.com/rizariaputrawira/mykit.git --path skills/engineering
gemini skills install https://github.com/rizariaputrawira/mykit.git --path skills/productivity
```

Rerun both commands to update.

</canonical-block>

## Oh My Pi

<canonical-block name="oh-my-pi">

From the checkout root, regardless of the folder name:

```bash
omp plugin marketplace add "$PWD"
omp plugin install mykit@rizariaputrawira
```

After the repository moves, you can use `omp plugin marketplace add rizariaputrawira/mykit` instead of adding the checkout. Use one source: both share the marketplace name `rizariaputrawira`. Start a new `omp` session after installing.

Run `omp plugin list --json` for the new install's cache path and `omp skill list --json` for discovery. Verify that the entries' `filePath` values are inside the new plugin's cache: `hide: true` for `ask-mykit` and `setup-mykit`, and `hide: false` for `egm-protocol`. Do not assume a bare name belongs to this install if another copy shadows it.

To refresh an existing **myKit** install, update the catalog and then recopy the plugin. A catalog update alone does not recopy a local install; the named upgrade refreshes it even at the same version:

```bash
omp plugin marketplace update rizariaputrawira
omp plugin upgrade mykit@rizariaputrawira
```

Restart OMP or run `/reload-plugins` in the TUI, then check discovery again.

</canonical-block>
