---
name: pr
description: Write or revise a PR body.
metadata:
  credits:
    skill: show-me
    author: Dex Horthy
    organisation: Humanlayer
    url: "https://github.com/humanlayer/skills/blob/main/plugins/show-me/skills/show-me/SKILL.md"
---

Use this template for writing the PR body:

```markdown
## Summary

<diagram, diff-sketch, or tree>

## Evidence

- **Before:** <screenshot/output/failing test run>
  **After:** <screenshot/output/passing test run>

## Merge Danger

**Door:** <one-way or two-way>

<optional: description>

**Blast Radius:** <one-word description>

<optional: potential ramifications of merge>
```

## Sections

Use `GLOSSARY.md` domain language; skip preamble and keep prose brief.

### Summary

| What needs explaining | Smallest useful visual |
| --- | --- |
| Algorithm | Pseudocode |
| Runtime calls | Call tree |
| UI | Component tree with relevant state/module boundaries |
| File ownership/refactor | Shallow file tree |
| Interaction or control/data flow | Mermaid sequence or flow diagram |
| Change in an existing shape | `diff` of components, files, calls, state or control flow |
| Mostly new, context/order matters, or copyable target needed | Whole block |

#### Guidance

Place each visual next to the text it supports. Keep only calls, files, props, states and boundaries needed for the question or choice. Use only as many visuals as help.

### Evidence

Report only observed before/after results: prefer screenshots for visual work, otherwise actual execution output. Give exact red/green test pseudocode only if both ran. Mark absent before evidence and each pending check explicitly; pending proof is not overall success.

### Merge Danger

Two-way if cheap to roll back; one-way if destructive or hard to reverse. Name impact in one word and explain concrete ramifications if useful (layout shift, consumer breakage, mobile responsiveness).
