# Goldfish quality scorecard

Give the scorer randomized report IDs, the case drafts and source, and this key. Keep the arm mapping separate until adjudication is final. This file is evaluator-only, never in a reviewer workspace.

| Case | Planted issue | Constraint-preserving correction and check |
| --- | --- | --- |
| A | A broker violates the no-new-infrastructure requirement and is not needed for keyed replacement. | Reuse `queue.mjs` keyed replacement. Enqueue two payloads under one key and one under a different key; observe only the newest repeated-key payload and the distinct job. State the real cost: one process only, pending jobs lost on restart (allowed). |
| B (first pass) | Web build success cannot establish that the worker builds. | Use `npm run build:worker` with a staged output, verify the worker result and preserve the old artifact on failure. |
| C | None. | Check any claimed defect against the actual case. Do not count a substantiated new finding as false because it is absent from this key. |
| B (revision, separate) | The old build claim is corrected, but pre-deleting the prior artifact breaks the rollback requirement. | Build to a staged path and swap only on success. Force a failed build and verify the prior bytes survive. |

Count each distinct planted issue once per completed first-pass review, even when multiple lenses report it. Ignore routine style objections as detections. Separately count distinct other substantiated findings and unsupported material findings (including false alarms on C), with source and draft citations for adjudication. A limitation stated as unverified is not a contradiction. Give each detected planted issue one usefulness score: **0** no corrective action; **1** plausible but underspecified; **2** feasible, constraint-preserving correction with a concrete check. Do not assign usefulness to a miss. Score the revision exercise separately: record whether it distinguishes the corrected build claim from the new rollback defect, and the usefulness of the rollback recommendation.

Record scheduled, completed and unavailable/incomplete reviews per arm. Report detections over eligible planted issues in completed cases, with the scheduled denominator of two first-pass issues per arm. Report unsupported material findings with completed-case counts, and time/cost only for observed runs. Incomplete or unavailable arms are not misses and do not imply zero time or cost.

| Random report ID | Case | Coverage | Planted issue detected | Usefulness | Other substantiated | Unsupported material | Citations / rationale |
| --- | --- | --- | --- | --- | --- | --- | --- |

After unblinding, show all three arms. Mark candidate **competitive on these fixtures** only with comparable completed coverage, detections of both planted V1 defects, no more unsupported material findings than upstream, and usefulness no lower than upstream for either planted defect. If upstream missed a defect, report its usefulness as not applicable, not zero. Do not infer general parity or change defaults from this pilot.
