# Work queue

Last updated: 2026-12-27  
Prioritization: blockers first, then prerequisites, then dependent capabilities.

| ID | Priority | Work item | Status | Depends on |
|---|---|---|---|---|
| W-001 | P0 | Resolve Snack/runtime module-resolution blocker without removing persistence | COMPLETE — v0.4.7 launches on physical iPhone without FileSystem; persistence preserved with AsyncStorage | v0.4.6 |
| W-002 | P0 | Verify screenshot save, full restart restore, replace, and delete on physical iPhone | COMPLETE — all lifecycle tests passed on iPhone, including clear and confirmed absence after restart; 4.86 MB JPEG smoke test passed | W-001 |
| W-003 | P1 | Inspect source and define the next app-code version scope | Completed for v0.4.0 scope | W-002 |
| W-004 | P1 | Research screenshot recognition feasibility and define observation schema | IN PROGRESS — v0.5.0 geometry proposals carried into v0.5.1; labelled-set and device validation still pending | W-002 |
| W-005 | P1 | Catalogue required data inputs for each existing analytical engine | Not started | Source project access |
| W-006 | P1 | Define market-data gap analysis and approved provider requirements | Not started | W-005 |
| W-007 | P2 | Integrate Binary Indicator Lab through a separate adapter | Not started | W-005, W-006 |
| W-008 | P2 | Integrate Интеллект700 through a separate adapter | Not started | W-005, W-006 |
| W-009 | P3 | Specify and test shared decision layer | Not started | W-007, W-008 |
| W-010 | P3 | Implement local analysis journal and diagnostics | Not started | W-004, W-007, W-008 |
| W-011 | P4 | Complete release readiness and request user approval | Not started | W-001–W-010 |
| W-012 | P0 | Execute mobile tests and iOS export for v0.5.2 when runner is available | BLOCKED — runner assignment not yet proven | GitHub Actions runner allocation |
| W-013 | P1 | Validate line primitives against manually labelled chart/non-chart screenshots | Not started — candidate geometry only; false-candidate rate unknown | W-004 |
| W-014 | P1 | Execute v0.5.3 synthetic regression suite and inspect response-band measurements | Pending — runner allocation blocker | W-012 |
| W-015 | P1 | Compare high-resolution sampling and visual-line candidates against labelled chart/non-chart screenshots | Not started — physical iPhone and labelled-set validation required | W-004 |
| W-016 | P1 | Validate v0.5.5 RGB candle-shape geometry candidates against labelled real chart/non-chart screenshots and Expo Go | Superseded by v0.5.6 robustness correction; real labelled-set and device evaluation remains pending | W-015 |
| W-017 | P1 | Validate v0.5.6 candle-shape candidates under horizontal/diagonal indicator overlays and on real labelled chart/non-chart screenshots | Implemented; focused synthetic smoke passed; repository tests, Snack, device checks and precision/recall measurement pending | W-016 |
| W-012 | P0 | Re-run v0.5.0/v0.5.1 automated validation when GitHub assigns a runner | BLOCKED — jobs failed before runner assignment; no code commands executed | GitHub Actions runner availability |

| W-020 | P1 | Correct aspect-ratio distortion in Screenshot Vision and Super Vision sampling grids | Implemented in v0.6.4 candidate; regression tests added but execution and device validation pending | W-004 |

| W-021 | P1 | Localize chart band before candle-geometry search; keep UI controls outside the candle pass | Implemented in v0.6.5 candidate; automated execution and real-image/device validation pending | W-013 |

| W-022 | P1 | Support mixed neutral/chromatic candle clusters in chart-region localization and enforce non-vacuous mono-candle tests | Automated checks passed (72/72 tests; Expo iOS JS export); Snack/device and real-image validation pending | W-021 |

## Queue rules

- A P0 blocker is handled before feature expansion.
- Do not mark work complete merely because code exists.
- Each item must have acceptance criteria and a test record.
- Reprioritization must be recorded in `journals/DECISIONS.md`.
- Never reduce feature scope silently to make a test pass.

| W-018 | P1 | Validate v0.6.2 local native OCR and candidate label mapping against real chart screenshots | Implemented in candidate; repository tests, Expo prebuild/native iOS build, development-build OCR runtime and labelled-set accuracy pending | W-004 |

| W-019 | P1 | Verify independent visual/OCR lifecycles and stale-result suppression in v0.6.3 | Focused task runner tests 4/4 passed; full app tests, Expo SDK 58 native build and iPhone UI/runtime checks pending | W-018 |
