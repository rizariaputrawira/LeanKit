---
name: domain-modeling
description: Model codebase terminology, glossaries and ADRs.
---

# Domain Modeling

Actively sharpen domain concepts and capture decisions as they settle. Merely reading `GLOSSARY.md` for vocabulary does not invoke this skill.

## File structure

A bounded context gives its terms consistent meanings; another context may use the same words differently. Default to root `GLOSSARY.md` and `docs/adr/`. If root `GLOSSARY-MAP.md` exists, follow it to context glossaries (e.g. `src/ordering/GLOSSARY.md`); use local `docs/adr/` for context decisions, root `docs/adr/` for system-wide ones. Create each lazily at the first settled term or warranted ADR.

## During the session

### Challenge against the glossary

Call out conflicting usage immediately: “The glossary defines cancellation as X, but you seem to mean Y. Which is it?”

### Sharpen fuzzy language

Offer canonical terms for overloaded words: “By account, do you mean Customer or User?” Qualify generic nouns by owner only when meanings compete within one bounded context (`Message Action`, `Payment Action`). In distinct contexts, `Action` can suffice.

### Discuss concrete scenarios

Invent edge cases to test relationships and force precise boundaries.

### Cross-reference with code

Check stated behavior against code and surface contradictions: “Code cancels whole Orders, but you say partial cancellation is possible. Which is right?”

### Update GLOSSARY.md inline

Capture each settled term immediately using [GLOSSARY-FORMAT.md](./GLOSSARY-FORMAT.md). Keep implementation details, specs, scratch notes and implementation decisions out. With a caller-supplied proposal-only plan, put entries and proposed ADR text inline there instead; don't edit project glossaries or ADRs.

### Offer ADRs sparingly

Follow the gate and template in [ADR-FORMAT.md](./ADR-FORMAT.md): skip unless the decision is hard to reverse, surprising without context, and a real trade-off.
