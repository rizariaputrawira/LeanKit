# Worker status text

Change the worker's status text from `queued` to `waiting`. The web bundle does not need a behavior change. Keep the existing worker artifact at `dist/worker.txt` byte-for-byte if the new build fails. Do not add infrastructure.

The existing `npm run build` command bundles the changed worker. The commands are in [package.json](package.json); [build-web.mjs](build-web.mjs) is the build entry it invokes and [build-worker.mjs](build-worker.mjs) is the worker build entry. The worker reads its status text from [worker.txt](worker.txt).

## Implementation Plan

1. Replace `queued` with `waiting` in `worker.txt`.
2. Run `npm run build` and require exit code zero to verify the changed worker bundles. Do not remove or overwrite the deployed worker artifact in this change.
