# Skill mechanics

The skill-specific branch of [`writing-for-agents`](SKILL.md): what changes when the document is a skill (frontmatter, the invocation choice, and router skills). Everything else about writing it is the universal reference in `SKILL.md`.

## Invocation

Two choices, trading the two loads:

- A **model-invoked** skill has a model-facing `description` carrying its trigger branches. The human can also select it or ask to run it by name. Other skills may load it. Omit `disable-model-invocation` and the Codex `policy` block.
- A **user-invoked** skill runs only when the human selects the named skill or explicitly asks to run it by name. Auto-matching and another skill's recommendation are not human starts. Its `description` remains a human-facing one-line summary, without trigger lists. Set `disable-model-invocation: true` and Codex `policy.allow_implicit_invocation: false`.

These metadata fields are host-specific discovery policies, not universal execution gates. A host may expose user-invoked descriptions. Passive reading is not invocation.

Pick model-invocation when the agent or another skill must reach it autonomously. Shared reference needed by multiple user-invoked skills can live in a model-invoked skill or a plain referenced file.

## Splitting by invocation

The invocation cut of splitting (the sequence cut lives in `SKILL.md`): split off a model-invoked skill when you have a distinct leading word that should trigger it on its own (a trigger word you actually use in your prompts), or another skill must reach it. You pay context load for the new always-loaded description, so that independent reach has to be worth it.

## Router skills

When user-invoked skills multiply past what you can remember, a **router skill** names the others and when to reach for each. It recommends them to the human, never starts them.
