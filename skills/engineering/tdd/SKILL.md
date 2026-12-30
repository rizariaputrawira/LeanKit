---
name: tdd
description: Build or fix test-first, use red-green-refactor, or write integration tests.
---

# Test-Driven Development

Use `GLOSSARY.md` if present for vocabulary; honor relevant ADRs.

## What a good test is

Specify user-visible behavior through public interfaces; survive internal refactors. See [examples](tests.md) and [mocking guidelines](mocking.md).

## Seams: where tests go

A seam is where behavior is observable at a public boundary. Name each seam and what it catches/misses before tests. Exact prior human approval counts, including an approved plan; labels and proposals don't. Confirm missing or changed seams first. Prioritize critical paths and complex behavior.

If module depth, seam placement or interface shape is unsettled, load `codebase-design` for vocabulary, not a design session. Use host loader (OMP `skill://codebase-design`; aliases via `omp skill list --json`) or exposed installed entry, else exact human-supplied `SKILL.md` path. Verify myKit origin, name/model invocation and host exclusions; resolve assets beside entry. Missing/inaccessible/ambiguous: name it, request install/locator and stop dependent step.

## Anti-patterns

- **Coupled:** private methods, internal mocks or DB reads instead of public retrieval break on refactors.
- **Tautological:** duplicated computations or self-equality cannot disagree. Use a known literal, worked example or spec.
- **Mock drift:** a boundary fake can pass while the real dependency behaves differently. Ground its return values, errors and side effects in independent evidence such as documentation, types, recorded responses or contract tests. If evidence is missing, label the behavior as an assumption, not verified.
- **Horizontal slicing:** bulk tests lock in imagined structure. Use vertical tracer bullets; choose each next behavior after the last cycle.

## Rules of the loop

One confirmed seam, one failing test, then only enough code to pass it. No speculative features or future tests. Refactor in the review stage (`code-review`), not within red → green.
