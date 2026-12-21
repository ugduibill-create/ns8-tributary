# AGENTS.md
NS8 conventions: see the skills in https://github.com/NethServer/agents.

## Module notes
- Upstream is pinned by UPSTREAM_REF in app/Containerfile. When bumping it, check that app/ns8.patch, app/audio-only.patch and app/ux-fixes.patch still apply, in this order.
- ICE_SERVERS lives in state/tributary.env (may hold secrets), not in Redis.
