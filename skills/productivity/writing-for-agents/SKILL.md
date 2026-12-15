---
name: writing-for-agents
description: Write or edit skills and agent instructions, including AGENTS.md or CLAUDE.md.
---

Write for a repeatable **process**, not identical output, whether editing a skill, `AGENTS.md`, `CLAUDE.md`, or a referenced document. For skills, read [SKILL-MECHANICS.md](SKILL-MECHANICS.md).

## Context pointers

A **context pointer** (skill description, `AGENTS.md` link) names out-of-context material and when to reach it. Its wording, not the target, controls retrieval. Sharpen a missed must-have pointer before inlining its target. Front-load the leading word, keep one trigger per distinct branch, and omit identity the target carries.

## The two loads

- **Context load:** tokens and attention from always-loaded material; a disclosed document costs only its pointer until read.
- **Cognitive load:** paths humans must know and choose. Unpointed docs rely entirely on the human index. Spend this load where human judgment matters.

## Information hierarchy

| Tier | Content |
| --- | --- |
| In-file step | Ordered work; primary for a procedure |
| In-file reference | On-demand facts/rules; peers can stay flat (e.g. exhaustive review rules) |
| Disclosed reference | Sibling or external doc selected by a pointer |

**Progressive disclosure:** inline what every branch needs; point to branch-only material. This protects hierarchy, not just tokens: secondary reference can bury steps, but a buried requirement can also be missed. **Co-location:** group definitions, rules and caveats rather than fragmenting their meaning. **Sprawl:** even unique text thins attention; disclose by branch or split by sequence.

## Steps and completion criteria

End steps with **checkable**, **exhaustive** criteria; apply demand to flat reference too (“every rule applied”). “Every modified model accounted for” demands legwork; “produce a change list” permits rushing. “Understanding reached” is too vague: sharpen the criterion before hiding later work. Split only when the bound is irreducibly fuzzy and premature completion is observed.

## When to split

A split spends context or cognitive load; make it earn that cost.

- **By sequence:** when visible later steps make an agent rush, hide them across a real context boundary (handoff or subagent, not inline call). Merging can reintroduce the rush.
- **By invocation:** see [SKILL-MECHANICS.md](SKILL-MECHANICS.md).

## Leading words

Prefer pretrained anchors (_lesson_, _fog of war_, _tracer bullets_) to coined terms that need definitions. Repeat the anchor, not its explanation, to cue execution and invocation.

- “Fast, deterministic, low-overhead” → a _tight_ loop.
- “A loop you believe in” → _red_ (observably goes red on the bug).

**Negation** activates forbidden behavior (“don't think of an elephant”). Prompt positively (“write one-line comments”); pair necessary prohibitions with the desired action.

## Pruning

- **Single source of truth:** duplication inflates prominence and costs updates; reusing a leading word doesn't duplicate meaning.
- **Environment:** leave cheap lookups to `package.json`, config, layout or `--help`; cache only costly lookups, unwritten conventions, reasons or gotchas.
- **Relevance:** remove exposition and stale sediment; disclose live branch-specific material.
- **No-ops:** delete whole instructions the model follows by default. Resolve disagreement by running the document, not debating defaults. Replace weak leading words (_be thorough_) with effective ones (_relentless_).
