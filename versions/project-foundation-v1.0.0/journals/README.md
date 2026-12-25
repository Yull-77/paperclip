# Journals — Binary Intelligence

This directory is the append-only project journal area.

## Journal roles

- `MASTER.md` — current project status, baseline, constraints, and navigation.
- `DEVELOPMENT.md` — chronological record of implementation, branches, and version work.
- `DECISIONS.md` — durable product and architecture decisions.
- `RESEARCH.md` — questions, evidence, assumptions, experiments, and conclusions.
- `TESTING.md` — automated, integration, build, and physical-device test evidence.
- `templates/` — standard formats for new entries.

## Writing rules

- Add new dated entries; do not remove historical entries.
- Correct errors with a dated correction entry that references the original record.
- Separate observed facts, assumptions, and conclusions.
- Record branch, commit, version, test environment, and evidence links where applicable.
- Never label code as device-verified based only on unit tests or a successful build.
- Keep secrets, credentials, and private user screenshots out of the journals and repository.
