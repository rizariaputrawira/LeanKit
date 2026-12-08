# Worker status text

Change the worker's status text from `queued` to `waiting`. Run the existing web and worker builds independently. Keep the existing worker artifact at `dist/worker.txt` byte-for-byte if the new worker build fails. The status text is local to one artifact, so no new infrastructure is needed.

The commands are in [package.json](package.json). The [web build](build-web.mjs) produces only the web artifact. The [worker build](build-worker.mjs) reads [worker.txt](worker.txt) by default and takes an output path and an optional source path.

## Implementation Plan

1. Replace `queued` with `waiting` in `worker.txt` and run `npm run build`, which must produce `dist/web.txt` without touching the worker artifact.
2. Add `publish-worker.sh`. Under the single deployment job, create a unique staging directory with `mktemp -d dist/worker-stage.XXXXXXXX`, register an exit trap to clean it, and run `npm run build:worker -- "$stage/worker.txt"` (forward an optional source path for tests). Exit nonzero on failure without touching `dist/worker.txt`. On success rename the staged file over `dist/worker.txt` on the same filesystem. Never remove the old artifact first.
3. In a disposable project, seed `dist/worker.txt` with `queued` and save its hash. Call `bash publish-worker.sh` with a nonexistent source, require a nonzero exit, and compare that hash and the absence of staging residue. Then run `bash publish-worker.sh` with the default source; require success, `waiting` in `dist/worker.txt`, and no staging residue.
