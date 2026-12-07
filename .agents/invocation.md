# Model-invoked vs user-invoked

Every `SKILL.md` in this repo is a skill. Invocation is a repository contract; host-specific metadata helps discovery but is not a universal execution gate.

- **User-invoked**: run only when the human selects the named skill in the host or explicitly asks to run it by name. An auto-match or another skill's recommendation is not a human start. Set `disable-model-invocation: true` in the frontmatter (Claude Code and OMP) and `policy.allow_implicit_invocation: false` in `agents/openai.yaml` (Codex). The `description` is human-facing: a one-line summary without trigger lists.
- **Model-invoked**: reachable by **model or user**. The default: omit `disable-model-invocation` and the `policy` block from `agents/openai.yaml`. The `description` is **model-facing** and keeps rich trigger phrasing ("Use when the user wants…, mentions…, asks for…") so auto-invocation fires. The test for whether a skill should stay model-invoked: _could the model usefully reach for this autonomously?_ (Reuse is the reason to extract a skill, not the test.)

In OMP, `disable-model-invocation: true` hides the description from model discovery, not access: explicit `/skill:<name>` remains available when skill commands are enabled, and `skill://<name>` is technically resolvable. Other hosts may handle the metadata differently. The model must not execute a user-invoked skill as a dependency; recommend that the human start it. Passive reading is not invocation. A user-invoked skill may invoke model-invoked skills, but never another user-invoked skill.

Every skill also carries an `agents/openai.yaml` beside its `SKILL.md`. It holds Codex UI metadata: `interface.display_name` and `interface.short_description` for the skill picker, and, for user-invoked skills, the `policy.allow_implicit_invocation: false` that pairs with `disable-model-invocation`. Keep the two in sync: a skill is user-invoked in both harnesses or neither.

Bucket `README.md`s and the top-level `README.md` group entries into **User-invoked** and **Model-invoked**.

## Dependencies between them

Explicitly name each model-invoked dependency and tell the agent to load it. At first operative use: In Oh My Pi, read `skill://<name>` and follow its instructions. Otherwise prefer the active host's loader or exposed installed path. If neither is exposed, accept an exact installed `SKILL.md` path supplied by the human. Verify the file's `name` and model-invoked status from metadata, and honor any known host disable or exclusion. Resolve companions relative to that installed file. Never search guessed host directories or silently resolve an ambiguous same-name skill. If missing, inaccessible or ambiguous, name the dependency, request installation or the intended locator as applicable, and stop before the dependent step.

Load one skill at a time, in the order the step names them. When a fresh subagent needs a dependency, include the same loading instructions and any human-supplied exact path in its prompt. Keep shared reference docs within the skill that owns them; load that skill rather than hardcoding paths into its folder.

Router prose and bucket READMEs can use `/name` as a human-facing label. It is not an operative dependency instruction. Only the human can start a user-invoked skill. For a prerequisite such as `setup-leankit`, recommend the human start it; give a command only when verified for the current host (`/skill:setup-leankit` in Oh My Pi).

## Delegation

State the required separation and result in portable terms. Request a fresh child, disabling inherited conversation when supported. Add native execution details when they change how to achieve the result; never invent an independent reviewer or designer when one cannot start.

In OMP use the live `task` schema. Prefer one `context` and `tasks[]` batch for independent items, or dispatch flat calls together when batching is unavailable. Use a one-element `steps` array instead of `task` only when that schema is offered. Give each item `solutionSpace` and omit agent and model overrides unless a specific capability is required. Consume inline results or automatic background delivery; use `wait` only when blocked and available, otherwise end the turn for delivery. Never poll. Use `agent://<id>` only to recover an artifact or truncated output. Elsewhere use the host's supported result mechanism.

## Passive vs active domain work

Merely _reading_ `GLOSSARY.md` for vocabulary is a one-line prose pointer, not the `domain-modeling` skill. Only the active build/sharpen discipline (challenge terms, edge-case scenarios, write ADRs, update `GLOSSARY.md` inline) is `domain-modeling`.
