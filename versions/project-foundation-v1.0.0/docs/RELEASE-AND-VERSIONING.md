# Release and versioning process

## 1. Version identity

Application versions use `vMAJOR.MINOR.PATCH`:
- MAJOR: incompatible product architecture or major workflow changes.
- MINOR: accepted new capability that remains compatible with the existing product contract.
- PATCH: correction or small compatible improvement.

During exploration, use descriptive candidate branches and do not imply that a candidate is an approved release.

## 2. Immutable snapshots

Each application version must have `versions/<version>/` containing:
- the complete source files required to reconstruct the version;
- `package.json` and platform/app configuration;
- README describing scope and exclusions;
- VERIFICATION record with commands, workflow links, and device-test status.

Never overwrite or delete a snapshot. A correction becomes a new version directory.

## 3. Branch process

1. Start from the recorded approved baseline.
2. Create a new candidate branch.
3. Implement one coherent change.
4. Test and review.
5. Update `CHANGELOG.md` and journals.
6. Add a new immutable snapshot.
7. Report the commit and verification evidence.
8. Wait for explicit user approval before promoting to the approved working line.

## 4. Promotion and rollback

- The user alone approves promotion.
- Before promotion, identify exact source and target commits and summarize the diff.
- Do not force-push or rewrite history.
- Rollback means selecting a previously retained version/commit and creating a new revert/rollback commit or branch. Do not delete later versions.
- Record every promotion and rollback in the development journal.

## 5. Documentation-only changes

Documentation and governance changes are also recorded in journals. A significant documentation baseline receives its own snapshot under `versions/`. Documentation work must not silently change app behavior.

## 6. Changelog discipline

For each entry record:
- date and version/branch;
- summary and motivation;
- added/changed behavior;
- explicitly excluded behavior;
- tests run and exact result;
- device-test result;
- known limitations;
- approval/promotion status.
