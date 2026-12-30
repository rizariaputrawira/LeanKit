# Issue tracker: GitLab

Issues and specs live in GitLab; use `glab`.

Intended GitLab project: <host>/<namespace>/<project>

## Verify the intended project

Before access and again before first mutation, run `glab repo view` from project root without override (`-F json` if supported). Match its project web URL host and full path, including subgroups, against the confirmed setup or configured identity. Stop with the specific prerequisite on missing, conflicting, inaccessible or mismatched identity; no remote inference or upstream fallback.

Scope issues, MRs, labels and wayfinding to that host/project. Check installed help: use `--repo <verified-project-url>` where supported; for `glab api` use `--hostname <host>` and project ID or URL-encoded path. `projects/:id/...` and implicit targeting require verified project context. Stop if unscopable.

## Conventions

- Create: `glab issue create --title "..." --description "..."` (heredoc for multiline; `--description -` opens editor).
- Read: `glab issue view <number> --comments` (`-F json` for machines).
- List: `glab issue list -O json` with `--label` filters.
- Parent issue: start child description with `Part of #<parent>`; link with `glab issue create --linked-issues <parent> --link-type relates_to` where supported.
- Blocking: native link via `glab issue note <child> --message "/blocked_by #<blocker>"` on Premium/Ultimate; read back the link. If native blocking is unavailable use a `Blocked by: #<n>, #<n>` line atop the description.
- Note then close: `glab issue note <number> --message "..."`, `glab issue close <number>` (no closing-comment option).
- Labels: `glab issue update <number> --label "..."` / `--unlabel "..."` (comma-separated or repeat).
- MRs: `glab mr create`, `glab mr view`, `glab mr note`; verify the target project, not just the source fork.

## Merge requests as a triage surface

**MRs as a request surface: no.** Set `yes` to triage external MRs with the same labels/states as issues.

- Read: `glab mr view <number> --comments`, `glab mr diff <number>`.
- List: `glab mr list -O json`; exclude authors who are project members/owners.
- Mutate: `glab mr note`, `glab mr update --label`/`--unlabel`, `glab mr close`.

Issue and MR numbers are separate; `#42` is unambiguous once the surface is known.

Publish/fetch tickets as issues, using the commands above.

## Wayfinding operations

- Map: `glab issue create --label wayfinder:map`; body holds Notes, Decisions so far and fog. Native epic where supported and scoped; labelled issue works on all tiers.
- Child: use parent link above and label `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`).
- Frontier: `glab api projects/:id/issues/<map>/links`; take first open, unassigned `wayfinder:<type>` child in map order with all blockers verified closed. Read child `is_blocked_by` links and textual `Blocked by` refs. Unknown/conflicting evidence blocks.
- Claim before work: `glab issue update <n> --assignee <username>` (driving dev).
- Resolve: `glab issue note <n> --message "<answer>"`, `glab issue close <n>`, then insert `- [title](link): gist` inside `## Decisions so far`, using the child issue URL.
