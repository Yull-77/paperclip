# Work queue

Last updated: 2026-12-26  
Prioritization: blockers first, then prerequisites, then dependent capabilities.

| ID | Priority | Work item | Status | Depends on |
|---|---|---|---|---|
| W-001 | P0 | Resolve Snack/runtime module-resolution blocker without removing persistence | COMPLETE — v0.4.7 launches on physical iPhone without FileSystem; persistence preserved with AsyncStorage | v0.4.6 |
| W-002 | P0 | Verify screenshot save, full restart restore, replace, and delete on physical iPhone | COMPLETE — all lifecycle tests passed on iPhone, including clear and confirmed absence after restart; 4.86 MB JPEG smoke test passed | W-001 |
| W-003 | P1 | Inspect source and define the next app-code version scope | Completed for v0.4.0 scope | W-002 |
| W-004 | P1 | Research screenshot recognition feasibility and define observation schema | IN PROGRESS — v0.4.9 uses bounded local JPEG decoding and unconfirmed pixel-detail candidates; full chart recognition not implemented | W-002 |
| W-005 | P1 | Catalogue required data inputs for each existing analytical engine | Not started | Source project access |
| W-006 | P1 | Define market-data gap analysis and approved provider requirements | Not started | W-005 |
| W-007 | P2 | Integrate Binary Indicator Lab through a separate adapter | Not started | W-005, W-006 |
| W-008 | P2 | Integrate Интеллект700 through a separate adapter | Not started | W-005, W-006 |
| W-009 | P3 | Specify and test shared decision layer | Not started | W-007, W-008 |
| W-010 | P3 | Implement local analysis journal and diagnostics | Not started | W-004, W-007, W-008 |
| W-011 | P4 | Complete release readiness and request user approval | Not started | W-001–W-010 |

## Queue rules

- A P0 blocker is handled before feature expansion.
- Do not mark work complete merely because code exists.
- Each item must have acceptance criteria and a test record.
- Reprioritization must be recorded in `journals/DECISIONS.md`.
- Never reduce feature scope silently to make a test pass.
