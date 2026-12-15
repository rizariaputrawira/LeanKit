---
name: diagnosing-bugs
description: Debug failures, errors, regressions or slowness.
---

# Diagnosing Bugs

For hard bugs; justify any skipped phase explicitly. Before exploring code, read `GLOSSARY.md` if present and relevant ADRs.

## Redact

Replace every secret in shown commands, outputs and artifacts with `<REDACTED>`. Reference credentials through env vars; captured artifacts may include auth headers, so quote only signal. If redaction leaves insufficient evidence, say so and ask the user.

## Phase 1: Build a feedback loop

Invest here first: a tight pass/fail loop drives the actual code path and detects the user's exact symptom, not just whether something crashes.

### Ways to construct one, in roughly this order

1. Failing unit, integration or e2e test at the seam that reaches the bug.
2. Curl/HTTP script against a running dev server.
3. CLI fixture with stdout diff against known-good output.
4. Playwright/Puppeteer with DOM, console or network assertions. A native browser can inspect viability, not replace unattended assertions.
5. Replay a saved real request, payload or event log in isolation.
6. Minimal throwaway harness (one service, mocked deps, one function call).
7. Property/fuzz loop (e.g. 1000 random inputs for intermittently wrong output).
8. Automated state boot/check harness for `git bisect run` across commits, datasets or versions.
9. Diff identical inputs across versions or configs.
10. Human interaction as last resort: use installed-relative `scripts/hitl-loop.template.sh` with a shared interactive terminal; otherwise give fixed steps and collect redacted terminal/chat observations. Define symptom vs pass and repeat identical steps each run.

### Tighten the loop

Cache setup, skip unrelated init and narrow scope; assert the precise symptom; pin time, seed RNG, isolate filesystem and freeze network. Aim for seconds, not minutes.

### Non-deterministic bugs

Raise and stabilize reproduction rate: repeat 100×, parallelize, stress, narrow timing windows or inject sleeps. A repeatable 50% failure rate is useful; 1% is not.

### When you genuinely cannot build a loop

Stop before hypotheses. List attempts and ask for reproducing environment access, a redacted HAR/log/core dump/timestamped recording, or permission for temporary production instrumentation.

### Completion criterion: a tight loop that goes red

Show the already-run unattended command and redacted output, or the actual redacted human observation from fixed steps and how it distinguishes symptom from pass. Require precise, repeatable, seconds-fast results (pinned high rate for flakes). A proposed procedure, ambiguous observation or code theory is not evidence; ask for better evidence before Phase 2.

## Phase 2: Reproduce + minimise

Watch the loop go red repeatedly (or at a debuggable rate) for the user's failure, not a nearby one; capture its error, wrong output or slow timing.

### Minimise

Remove inputs, callers, config, data and steps one at a time, rerunning the same loop (including human observations if needed). Advance only when removing any remaining element makes it green.

## Phase 3: Hypothesise

Rank 3–5 hypotheses before testing. Give each a falsifiable prediction: “If X causes it, changing Y removes it / changing Z worsens it.” Discard or sharpen vague ideas. Show the ranking to the user before testing for domain knowledge or prior eliminations; continue without waiting if AFK.

## Phase 4: Instrument

One variable per prediction. Prefer debugger/REPL (OMP native `debug`/DAP when an adapter exists), then targeted boundary logs, never “log everything.” Give every debug log a unique prefix, e.g. `[DEBUG-a4f2]`. For perf, baseline before fixing (harness, `performance.now()`, profiler or query plan), then bisect rather than logging.

## Phase 5: Fix + regression test

Use the real call-site pattern: a single-caller test for a multi-caller bug, or a unit seam that misses the chain, gives false confidence. If no correct seam exists, record that architectural finding for cleanup rather than writing a misleading test.

At a correct seam, turn the minimal repro into a test and watch it fail before fixing. For forced red, `diff` against a pristine copy to prove the code/fixture mutation landed. Apply the fix, watch the test pass, then rerun the original unminimised Phase 1 loop (fresh human observation if needed).

## Phase 6: Cleanup

Before done: original repro is green; regression test passes or missing seam is documented; `grep` confirms all tagged logs removed; delete throwaway prototypes or move to a clearly marked debug location; state the confirmed hypothesis in the commit/PR message.
