---
name: tdd
description: Build or fix test-first, use red-green-refactor, or write integration tests.
---

# Test-Driven Development

Apply these rules before and during each red → green cycle. Read `GLOSSARY.md` if present for test/interface vocabulary; respect relevant ADRs.

## What a good test is

Specify user-visible behavior through public interfaces; survive internal refactors. See [examples](tests.md) and [mocking guidelines](mocking.md).

## Seams: where tests go

A seam is the public boundary where behavior is observable. Before any tests, name proposed seams and what each catches/misses; get user agreement. Prioritize critical paths and complex behavior, not every edge.

If module depth, seam placement or interface shape is undecided, consult `codebase-design` for module/interface/depth/seam/adapter/leverage/locality vocabulary, not a design session. Use host loader/installed path (OMP: `skill://codebase-design`, collision alias from `omp skill list --json`); accept human-supplied exact installed `SKILL.md` only if neither is exposed. Verify leankit origin, name, model-invoked metadata and host exclusions; resolve assets beside it. If missing/inaccessible/ambiguous, name it, request installation/intended locator and stop the dependent step.

## Anti-patterns

- **Coupled:** private methods, internal mocks or side channels (e.g. DB read instead of public retrieval) break on refactors.
- **Tautological:** recomputing the result or snapshot the same way, or equating constants, cannot disagree. Use a known literal, worked example or spec.
- **Horizontal slicing:** bulk tests lock in imagined structure. Use vertical tracer bullets; each next behavior test responds to the last cycle.

## Rules of the loop

One confirmed seam, one failing test, then only enough code to pass it. No speculative features or future tests. Refactor in the review stage (`code-review`), not within red → green.
