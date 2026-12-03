# Archived: V2.22 photographic commercial (not used)

**Status: archived in KAI V2.23. The owner kept the original cinematic commercial.**

KAI V2.22 tried to make the 20-second commercial locally from the approved photographs only. The
candidate was product-exact, but it had about half the original film's on-screen travel and a still
climax: it could not move the break, the caramel or the liquid chocolate. After reviewing the
comparison, the owner chose to keep the original film for its dynamic product movement, caramel motion
and liquid chocolate sequence, and accepted its known differences from the canonical photographs for
this fictional portfolio campaign. No further video experiments are planned.

What this folder is, and is not:

- `scripts/` holds the V2.22 production tools exactly as committed in `d62e94f` (moved here from
  `scripts/commercial/`). They are kept only so the finding can be reproduced.
- Nothing here is imported by the site, copied into `static/`, or part of any production build.
  `pnpm verify:static` fails if any file other than the approved images, the original film's four
  delivery files and the fonts appears in the build.
- The rendered candidate, its site preview and the comparison pages stay in the ignored
  `artifacts/v222-film/` folder on the development laptop. They are never committed or published.

See `scripts/README.md` for how the tools were run.
