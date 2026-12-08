# Pending job coalescing

This service runs as one process and receives at most ten jobs a minute. At most one pending job may exist for each key; the newest pending payload wins. Losing pending jobs on process restart is acceptable. Deployment may not add infrastructure. In-flight jobs are not pending.

Use a Redis broker to coalesce pending jobs. This is the only way to replace a pending payload by key; the [current queue](queue.mjs) can only enqueue, not replace. The broker has no other purpose in this change.

## Implementation Plan

1. Provision a Redis instance and change producers to store pending jobs by key there. The consumer atomically removes the next pending job before processing it.
2. Enqueue two pending payloads with the same key and one with another key. Drain the queue and check that only the newest payload for the repeated key and the other job run. Restart before draining a separate sample; loss of those pending jobs is allowed.
