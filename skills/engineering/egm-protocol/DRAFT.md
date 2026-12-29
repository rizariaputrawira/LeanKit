> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Draft



1. Read the explicitly supplied brief or notes. If none were supplied, use the current conversation only if it supplies enough problem and design context; otherwise ask for the missing input. Never select an older artifact merely because it exists. Stop on empty or unreadable input.
2. Inspect relevant repository terminology and interfaces. Reconcile the proposed design with confirmed brief decisions: identify contradictions and material new architectural, interface, or dependency decisions, and ask the human to settle them. Preserve undecided matters as open questions rather than inventing decisions.
3. Under the protocol's run and storage rules, write `design-draft.md` with `Problem`, `Goals and constraints`, `Design`, `Alternatives`, `Risks`, `Implementation Plan`, and `Verification`. Name ordered edits, relevant paths and interfaces, tests, and remaining unknowns. Explain alternative trade-offs and the rationale for actual decisions. Do not change application files.
4. Assess the complete draft under [the review gate](./ARTIFACTS.md#review-gate) before presenting it for approval or publication. Give the exact draft path; no per-section gates. Save or export to `docs/designs/<slug>.md` or another allowed path only on explicit consent; cancellation leaves the artifact in the current phase.
5. Stop at the draft. Review may be requested separately with its exact path; never implicitly publish, commit or implement.
