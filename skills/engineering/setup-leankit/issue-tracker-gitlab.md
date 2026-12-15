# Issue tracker: GitLab

Issues and specs live in GitLab; use `glab` in the clone (`git remote -v` to inspect its project selection).

## Conventions

- Create: `glab issue create --title "..." --description "..."` (heredoc for multiline; `--description -` opens editor).
- Read: `glab issue view <number> --comments` (`-F json` for machines).
- List: `glab issue list -O json` with `--label` filters.
- Note then close: `glab issue note <number> --message "..."`, `glab issue close <number>` (no closing-comment option).
- Labels: `glab issue update <number> --label "..."` / `--unlabel "..."` (comma-separated or repeat).
- MRs use `glab mr create`, `glab mr view`, `glab mr note`, etc.; GitLab equivalents of `gh pr` use `mr` and `note`/`--message` instead of `comment`/`--body`.

## Merge requests as a triage surface

**MRs as a request surface: no.** Set `yes` to triage external MRs with the same labels/states as issues.

- Read: `glab mr view <number> --comments`, `glab mr diff <number>`.
- List: `glab mr list -O json`; exclude authors who are project members/owners.
- Mutate: `glab mr note`, `glab mr update --label`/`--unlabel`, `glab mr close`.

Issue and MR numbers are separate; `#42` is unambiguous once the surface is known.

## When a skill says "publish to the issue tracker"

Create a GitLab issue.

## When a skill says "fetch the relevant ticket"

Run `glab issue view <number> --comments`.

## Wayfinding operations

- Map: `glab issue create --label wayfinder:map`; body holds Notes, Decisions so far and fog. Native epic where supported; labelled issue works on all tiers.
- Child: start description `Part of #<map>`; link with `glab issue create --linked-issues <map> --link-type relates_to`; label `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`).
- Blocking: native UI-visible link via `glab issue note <child> --message "/blocked_by #<blocker>"` on Premium/Ultimate; otherwise top description line `Blocked by: #<n>, #<n>`. All blockers must close.
- Frontier: `glab api projects/:id/issues/<map>/links`; first open child in map order with `wayfinder:<type>`, no assignee and no open blocker. Check `blocked_by` via `glab api projects/:id/issues/<child-iid>/links` or fallback line.
- Claim before work: `glab issue update <n> --assignee @me` (driving dev).
- Resolve: `glab issue note <n> --message "<answer>"`, `glab issue close <n>`, index linked gist in Decisions so far.
