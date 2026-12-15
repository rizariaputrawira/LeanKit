# Writing Agent Briefs

On `ready-for-agent`, post the brief as the authoritative AFK contract; body and discussion are context. For an issue specify what to build; for a PR specify what remains on the diff (gaps, review points).

## Principles

### Durability over precision

Name types, signatures, config shapes and behavior; file paths, line numbers and assumptions about implementation go stale.

### Behavioral, not procedural

Specify e.g. optional `SkillConfig.schedule: CronExpression` or the summary a no-argument `/triage` should show, not a `src/types/skill.ts` line edit or a handler switch.

### Complete acceptance criteria

Independently verifiable criteria, e.g. `gh issue list --label needs-triage` returns initially classified issues, not “triage works.”

### Explicit scope boundaries

Name adjacent work to leave untouched.

## Template

```markdown
## Agent Brief

**Category:** bug / enhancement
**Summary:** one line

**Current behavior:** Status quo, failure or existing PR diff.

**Desired behavior:** Target behavior, edge cases and errors.

**Key interfaces:** Relevant types, signatures, return contracts, config shapes.

**Acceptance criteria:**
- [ ] An independently verifiable outcome

**Out of scope:** Adjacent changes to avoid.
```

## Examples

### Good agent brief (bug)

- **Current → desired:** `SkillMetadata.description` truncates mid-word at 1024; change validation/processing, not the type. Below 1024 stays unchanged; over 1024 truncates at the last word boundary that fits plus `...`, total ≤1024. Find SKILL.md frontmatter readers/writers. Limit and multiline support are out of scope.

### Good agent brief (enhancement)

- **Current → desired:** Closed `wontfix` enhancements lack persistent reasoning. On rejection create/update `.out-of-scope/<concept>.md` with concept heading, `**Decision:**`, `**Reason:**` and issue links under `**Prior requests:**`. Verify close creates/updates with reasoning and link; equivalent requests append to the same file and get surfaced during early triage of `.out-of-scope/*.md`. Human confirms matches; no automatic matching, reopening or bug records.

### Good agent brief (PR)

- **Current → desired:** Contributor's `triage list --json` handles success but errors are human text and untested. Reuse existing serializer; output well-formed JSON on stdout for success and errors (`{ "error": string }`), with unchanged exit codes. Verify success and error JSON, test success and unchanged default output byte-for-byte. No other command or success schema changes.

### Bad agent brief

“Fix the triage bug around line 150 of `src/triage/handler.ts`.” No category, behavior, acceptance criteria or scope; position will stale.
