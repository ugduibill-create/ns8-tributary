# AGENTS.md
NS8 conventions: see the skills in https://github.com/NethServer/agents.

## Module notes
- Upstream is pinned by UPSTREAM_REF in app/Containerfile. When bumping it, check that app/ns8.patch and app/audio-only.patch still apply.
- ICE_SERVERS lives in state/tributary.env (may hold secrets), not in Redis.
