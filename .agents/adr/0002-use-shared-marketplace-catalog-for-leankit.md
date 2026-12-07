# Use a shared marketplace catalog for leankit

leankit ships one explicit catalog in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` for OMP and hosts that support the Claude-compatible format. OMP is the default and tested route; other host adapters require their own verification. Complete skill directories remain the portable fallback for hosts without a compatible marketplace adapter.

A shared catalog avoids maintaining duplicate manifests or generated skill copies across the engineering and productivity buckets. The plugin version tracks `package.json`, and each shipped skill must be listed in the manifest.

Upstream marketplace listings and historical runtime observations do not establish leankit's availability or host compatibility.
