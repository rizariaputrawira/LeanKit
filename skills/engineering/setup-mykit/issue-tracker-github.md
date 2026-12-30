# Issue tracker: GitHub

Issues and specs live in GitHub; use `gh`.

## Conventions

At setup and before first mutation per session, run `gh repo view --json nameWithOwner,hasIssuesEnabled` in project root without override. Require the intended repo and enabled issues; stop on missing or mismatched identity, including upstream parent.

- **Create an issue**: `gh issue create --title "..." --body "..."` (heredoc for multiline).
- **Read an issue**: `gh issue view <number> --json number,title,body,labels,comments`.
- **List issues**: `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'`; adjust `--label` and `--state`.
- **Sub-issue**: `gh issue create --parent <parent> ...` or `gh issue edit <parent> --add-sub-issue <child>` (`gh` 2.94+). Older: `gh api --method POST repos/<owner>/<repo>/issues/<parent>/sub_issues -F sub_issue_id=<child-db-id>`. If unavailable, start child body `Part of #<parent>`.
- **Blocking**: `gh issue create --blocked-by <n>,<n> ...` or `gh issue edit <child> --add-blocked-by <blocker>` (`gh` 2.94+). Older: `gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-db-id>`. Both API writes take numeric database IDs (`gh api repos/<owner>/<repo>/issues/<n> --jq .id`), not numbers or `node_id`. If native unavailable, start body `Blocked by: #<n>, #<n>`.
- **Verify blockers**: `.issue_dependencies_summary.blocked_by` only filters. Read all native edges (`gh api --paginate repos/<owner>/<repo>/issues/<n>/dependencies/blocked_by` or `gh issue view <n> --json blockedBy` if `nodes` covers `totalCount`) and textual `Blocked by` refs, even on sub-issues. Use text alone only if native edges are confirmed unavailable. Require exact issue closure for external blockers and the workflow's landing/acceptance proof for internal blockers. Missing, unknown or conflicting evidence blocks.
- **Comment / labels / close**: `gh issue comment <number> --body "..."`; `gh issue edit <number> --add-label "..."` / `--remove-label "..."`; `gh issue close <number>`. Comment before close: `gh issue close --comment` on an already-closed issue drops the comment and exits 0.

## Pull requests as a triage surface

**PRs as a request surface: no.** Set `yes` to triage external PRs with the same labels/states as issues.

- Read: `gh pr view <number>`, `gh pr view <number> --comments` (off TTY only comments, not body), `gh pr diff <number>`.
- List external: `gh api --paginate 'repos/{owner}/{repo}/pulls?state=open' --jq '.[] | select(.author_association | IN("OWNER","MEMBER","COLLABORATOR") | not) | {number, title, author: .user.login, author_association, labels: [.labels[].name]}'`.
- Mutate: `gh pr comment`, `gh pr edit --add-label`/`--remove-label`, `gh pr close`.

Shared number space: for bare `#42`, try `gh pr view 42`, then `gh issue view 42`.

Publish/fetch tickets as issues, using the commands above.

## Wayfinding operations

- Map: `gh issue create --label wayfinder:map`; body holds Notes, Decisions so far and fog.
- Child: native sub-issue with `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`); with no sub-issues, add to map task list and start child body with `Part of #<map>`.
- Frontier: list open, unassigned children in map order (`gh api --paginate repos/{owner}/{repo}/issues/<map>/sub_issues`, or the task list). Take the first whose native and textual blockers are all verified closed.
- Claim before work: `gh issue edit <n> --add-assignee @me` (driving dev).
- Resolve: `gh issue comment <n> --body "<answer>"`, `gh issue close <n>`, then insert `- [title](link): gist` inside `## Decisions so far`, using the child issue URL.
