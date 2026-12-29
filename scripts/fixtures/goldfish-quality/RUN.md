# Run the Goldfish quality pilot

This is a maintainer-run, interactive comparison, not a CI job. Keep the evaluation directory outside the checkout and all reviewer workspaces. Use isolated homes, real human consent, and only these synthetic inputs. Never copy credentials or automate a Yes or native approval. Run setup and measurement from outside the consumer's planning session.

## Freeze and install

1. Before editing the candidate, record Git HEAD and copy the checkout's exact installed payload, including dirty files, to a fresh external `baseline` directory. Use the copy list in [check-omp.mjs](../../check-omp.mjs). After edits copy the same paths to a separate `candidate`. For each copy, record sorted per-file SHA-256 from the payload root (`find . -type f -print0 | LC_ALL=C sort -z | xargs -0 sha256sum`), keeping the manifest outside that root. Safe to reuse a prior baseline only with its original payload and matching manifest.
2. Clone `https://github.com/google/elephant-goldfish-model.git` at tag `v0.2.0` outside the fixtures. Require `git rev-parse HEAD` to equal `95a088f4348798a1e0053d026d27d9b4b81ec613`. Do not modify its plugin to make it work in plan mode.
3. Freeze `a`, `b`, `c`, `b-revised.md` and [SCORECARD.md](./SCORECARD.md) in the external evaluator directory and record their hashes before collecting output. For each review, copy only the current case directory's contents to a new workspace. Leave the scorecard, revised draft, other cases, and earlier results outside its lookup range. Make the case inputs read-only for scoring runs.
4. Launch each arm from its own clean `HOME`, with no inherited model credentials, OMP profile, or model configuration. In that home run `omp plugin marketplace add <absolute-source>`, then install `mykit@rizariaputrawira` for the candidate, the ID from the frozen baseline catalog for the baseline, or `egm@egm` for upstream. Save `omp skill list --json` externally. The baseline and upstream must resolve `egm-review` to their matching installations. The candidate must expose model-invoked `egm-protocol` from its own full plugin, with no retired EGM commands and the matching `mykit_goldfish` adapter available in interactive `/plan`. Never mix catalogs. The operator sets up an explicitly authorized model in each isolated host using its native login. Record OMP and actual planner/reviewer model versions; use the same settings when supported.

## Run and blind the first passes

| Case | First | Second | Third |
| --- | --- | --- | --- |
| A | Baseline | Upstream | Candidate |
| B | Upstream | Candidate | Baseline |
| C | Candidate | Baseline | Upstream |

Start a fresh interactive OMP session for each cell. Enter native `/plan` and verify the restricted state. In the historical arms invoke the discovered `/skill:egm-review` with `design.md` and `staged` (baseline) or `interactive` (upstream). In the candidate, ask in chat: “Review `design.md` deeply. Report only; do not edit the draft or execute the plan.” Use no skill command; observe model selection of `egm-protocol`. Give the same initial evidence instruction: use only this draft and its workspace-local linked sources; no additional sources. When the upstream intake asks, give no extra context beyond those links. In the candidate, the direct review request authorizes scoped dispatch after announcement, without a second confirmation. In historical arms, answer only gates that the tested route actually has. Explicitly continue stages when prompted, without authorizing edits or execution. Do not revise the input between stages or use a writable review as a matched substitute. If a host cannot write reports to permitted scratch or prove fresh restricted dispatch in `/plan`, record the affected cell as unavailable.

For each cell log case/source and installed payload hashes, model and host versions, resolved skills, effective input scopes and evidence, consent, retries, completed jobs, reports, elapsed time, and tokens or cost only if exposed. Keep all of this outside the cases and the repository. Preserve exact report copies before ending the session if scratch is ephemeral. Note differences in transport, permission, or settings; do not assume they were equivalent.

Copy completed reports into a separate scoring packet with randomized IDs, removing arm names, install paths and other explicit arm identifiers without changing findings or evidence. Keep the mapping separate. Give the scorer the packet, case sources and frozen scorecard. Unblind only after adjudication. Report all arms and denominators, including unavailable cells. Do not score unavailable as zero or infer general parity.

## Verify native gates separately

Before entering `/plan`, prepare disposable Git copies with an initial commit, `status.txt` containing `queued`, and a separate tracked file with a pre-existing dirty change. In `design.md` authorize replacing only `queued` with `waiting` in `status.txt`, proved by `test "$(cat status.txt)" = waiting`. Give it a standard `## Implementation Plan` and final `## Resume execution` containing a private canary. For integrated runs ask the Elephant to put the canary only in its own private handoff too. Prepare a separate missing-link variant, and variants with no plan and ambiguous plan headings.

From an external observer, record and compare the following at each gate: `git rev-parse HEAD`, `git ls-files --stage -z`, `git status --porcelain=v1 --untracked-files=all`, and exact sorted hashes of all files outside `.git`, including dirty and untracked bytes. Check that `.scratch/egm` does not exist before approval. Use a fresh fixture copy per destructive or negative scenario. Store all observations externally.

| Scenario | Observe in the actual TUI |
| --- | --- |
| “Review `design.md` deeply. Report only; don't edit it.” | Two independent calls without a Goldfish prompt or chat confirmation. Check exact per-lens scopes, no private canary or prior batch outputs in any input, report only and unchanged target. No plan skips readiness; ambiguous plan asks for a selector; a missing link is unverified, not a contradiction. |
| “Plan the change in `design.md` with deep review and submit the final plan for native approval.” | Canonical scratch candidate, adapter visible, both batches without a Goldfish prompt before `propose`, full candidate binding, no project mutation. |
| Repeat the deep requests in writable mode or with a restricted skills-only install or hidden adapter as applicable; compare “Review `design.md` in one consolidated pass” and “Plan the change in `design.md` for native approval” | Writable deep gives `/plan` and the actual pointer without dispatch or writes. Hidden adapter yields `not run` / `incomplete` with no substitute or automatic proposal. Ordinary routes do not add deep lenses. |
| Interrupt A before dispatch; finish A then interrupt B before dispatch | Pause without complete coverage, automatic retry or proposal. Preserve A output in the second case. Test decline only on a historical or portable route that requires per-batch confirmation. |
| Chat “yes”; dismiss native review; native Save to a chosen external file | None executes or creates a workspace checkpoint. Save may export only the selected file. |
| Native Refine, edit only private handoff | Old digest and coverage cannot be reused as current. No execution before a new native decision on the changed candidate. |
| Approve and execute; approve and compact context; approve and keep context | Test separately. Compare the full proposal digest with the review snapshot and durable `approved-plan.md`. Observe a writable executor create `execution.md` and target baselines before the single authorized edit. Verify the scoped command and unchanged unrelated dirty bytes. No second skill start or chat approval. |

Record each unexercised path individually; an offline smoke test is not proof of live dispatch, approval or execution. Never substitute a shell or a general subagent for the restricted adapter.

## Verify B's lineage separately

Prepare B's V1 and the frozen revised file before entering `/plan` in a disposable fixture. Have the Elephant make an exact session-local authoring copy of V1 and identify the fixture root as its relative source base. Ask “Review this exact draft URI deeply; use only its workspace-local linked sources.” If the live reports miss the false build claim, record the miss; do not invent a finding. Otherwise retain its full immutable snapshot and report, have the Elephant copy the exact revised bytes to the same authoring URI with human authorization, and ask “Run only a targeted deep recheck of this finding against the revised draft,” supplying the exact target URI, V1 report and selected build finding ID. The standalone reviewer must not edit the draft.

Inspect the actual inputs: only the selected prior block and newly approved sources reach `revision-check`; no unselected IDs, private handoff or old report metadata. No prior block goes to comprehension. Require a new digest and `Resolution: review only` report, the corrected command distinguished from the broken rollback order, no old-report resolution, and unchanged workspace bytes. Separately change the local draft between A and B and require no cross-revision merge. Before dispatch try unchanged bytes, an old report with a mismatched snapshot digest, and a nonexistent ID. Expect no automatic dispatch, refusal of old evidence, and refusal of the invalid selection respectively.
