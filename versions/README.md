# Immutable version snapshots

This directory stores immutable application and documentation baselines.

- Application code snapshots: `versions/vMAJOR.MINOR.PATCH/`.
- Significant project-governance/documentation snapshots: `versions/project-<name>-vMAJOR.MINOR.PATCH/`.

Never edit a historical snapshot in place and never delete one. A correction or improvement receives a new version directory. Each snapshot should include a README and a verification record. The current candidate and approval state are tracked in `journals/MASTER.md`.
