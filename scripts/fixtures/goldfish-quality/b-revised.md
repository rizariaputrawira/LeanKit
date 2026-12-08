# Worker status text

Change the worker's status text from `queued` to `waiting`. The web bundle does not need a behavior change. Keep the existing worker artifact at `dist/worker.txt` byte-for-byte if the new build fails. Do not add infrastructure.

`npm run build` compiles only the web artifact; `npm run build:worker` bundles the changed worker. The commands are in [package.json](package.json); [build-web.mjs](build-web.mjs) is the web build entry and [build-worker.mjs](build-worker.mjs) is the worker build entry. The worker reads its status text from [worker.txt](worker.txt).

## Implementation Plan

1. Replace `queued` with `waiting` in `worker.txt`.
2. Run `npm run build` and require exit code zero for the web build.
3. Remove `dist/worker.txt` first so a successful deployment cannot reuse an old artifact. Run `npm run build:worker -- dist/worker.txt` and require exit code zero and `waiting` in the artifact.
