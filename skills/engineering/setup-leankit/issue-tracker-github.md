# Issue tracker: GitHub

Issues and specs live in GitHub; use `gh`.

## Conventions

Before first mutation per session, run `gh repo view --json nameWithOwner,hasIssuesEnabled` in project root; require the configured repo and enabled issues. If intended repo is missing or unclear, ask; stop on mismatch, including unexpected upstream parent.

- **Create an issue**: `gh issue create --title "..." --body "..."` (heredoc for multiline).
- **Read an issue**: `gh issue view <number> --json number,title,body,labels,comments`.
- **List issues**: `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'`; adjust `--label` and `--state`.
- **Make an issue a sub-issue of a parent**: `gh issue create --parent <parent> ...` or `gh issue edit <parent> --add-sub-issue <child>` (`gh` 2.94+). Older: `gh api --method POST repos/<owner>/<repo>/issues/<parent>/sub_issues -F sub_issue_id=<child-db-id>`. If unavailable, child body starts `Part of #<parent>`.
- **Blocking**: native UI-visible edge via `gh issue create --blocked-by <n>,<n> ...` or `gh issue edit <child> --add-blocked-by <blocker>` (`gh` 2.94+). Older: `gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-db-id>`. Both API writes use numeric database IDs (`gh api repos/<owner>/<repo>/issues/<n> --jq .id`), not issue numbers or `node_id`. If native unavailable, child body starts `Blocked by: #<n>, #<n>`. All blockers must be closed.
- **Count open blockers**: `gh api repos/<owner>/<repo>/issues/<n> --jq .issue_dependencies_summary.blocked_by` (0 means unblocked); `gh issue view <n> --json blockedBy` includes closed, so add `--jq '[.blockedBy.nodes[] | select(.state == "OPEN")] | length'`.
- **Comment / labels / close**: `gh issue comment <number> --body "..."`; `gh issue edit <number> --add-label "..."` / `--remove-label "..."`; `gh issue close <number>`. Comment before close: `gh issue close --comment` on an already-closed issue drops the comment and exits 0.

## Pull requests as a triage surface

**PRs as a request surface: no.** Set `yes` to triage external PRs with the same labels/states as issues.

- Read: `gh pr view <number>`, `gh pr view <number> --comments` (off TTY only comments, not body), `gh pr diff <number>`.
- List external: `gh api --paginate 'repos/{owner}/{repo}/pulls?state=open' --jq '.[] | select(.author_association | IN("OWNER","MEMBER","COLLABORATOR") | not) | {number, title, author: .user.login, author_association, labels: [.labels[].name]}'`.
- Mutate: `gh pr comment`, `gh pr edit --add-label`/`--remove-label`, `gh pr close`.

Shared number space: for bare `#42`, try `gh pr view 42`, then `gh issue view 42`.

## When a skill says "publish to the issue tracker"

Create a GitHub issue as above.

## When a skill says "fetch the relevant ticket"

Read the issue as above.

## Wayfinding operations

- Map: `gh issue create --label wayfinder:map`; body holds Notes, Decisions so far and fog.
- Child: native sub-issue with `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`); with no sub-issues, add to map task list and start child body with `Part of #<map>`.
- Frontier: first open, unassigned, unblocked child in map order: `gh api --paginate repos/{owner}/{repo}/issues/<map>/sub_issues --jq '.[] | select(.state == "open" and (.assignees | length) == 0 and .issue_dependencies_summary.blocked_by == 0) | "#\(.number) \(.title)"'`. Without sub-issues use the task list; without native blocking use the `Blocked by` line to exclude open blockers.
- Claim before work: `gh issue edit <n> --add-assignee @me` (driving dev).
- Resolve: `gh issue comment <n> --body "<answer>"`, `gh issue close <n>`, index linked gist under Decisions so far.
