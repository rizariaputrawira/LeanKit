# Out-of-Scope Knowledge Base

`.out-of-scope/` preserves durable reasons for rejecting enhancements and deduplicates repeat requests.

## Directory structure

One `.out-of-scope/<concept>.md` per concept, not per issue. Group all equivalent issues and PRs.

## File format

Readable short design doc, with examples/code where helpful:

```markdown
# Dark Mode

This project does not support user-facing theming.

## Why this is out of scope

`ThemeConfig` resolves one palette at build time. Runtime themes need a
provider, theme-aware resolution and persistence; theming belongs downstream.

## Prior requests

- #42: “Add dark mode support”
- #87: “Night theme for accessibility”
```

### Naming the file

Recognizable kebab-case concept name, e.g. `dark-mode.md`, `plugin-system.md`.

### Writing the reason

Explain project scope/philosophy, technical conflict or strategic decision. “Too busy now” is deferral, not rejection.

## When to check `.out-of-scope/`

Read all entries during triage context gathering. Match by concept (night theme ≈ dark mode), not keyword. Surface the file and reason; ask if maintainer still agrees.

| Maintainer response | Action |
| --- | --- |
| Confirm | Append new request to Prior requests; close. |
| Reconsider | Delete or update the record; triage new request normally. |
| Related but distinct | Triage normally. |

## When to write to `.out-of-scope/`

Only rejected `wontfix` enhancements, including enhancement PRs. Not bugs; not already-built behavior (point closing comment at implementation). Once maintainer decides, append to matching concept or create one with decision, reason and first request; post explanatory comment linking file, then close with `wontfix`.

## Updating or removing out-of-scope files

If maintainer reverses rejection, remove the record; old issues are historical, no reopening needed. Triage the triggering request normally.
