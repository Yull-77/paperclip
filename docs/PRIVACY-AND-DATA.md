# Privacy and data handling policy

Status: project policy baseline.

## 1. Default handling

The current v0.3.0 candidate is designed for local screenshot storage on the device. It does not implement user screenshot upload to GitHub or a project backend. Do not add remote storage, cloud sync, analytics, or third-party AI processing without an explicit design and user approval.

## 2. Data categories

Treat these separately:
- Screenshot image bytes.
- File metadata (filename, MIME type, dimensions, byte size).
- Extracted visual observations.
- Market-data records and their source/license.
- Engine inputs and outputs.
- Local analysis history and diagnostics.
- Credentials and application secrets.

Store only what is required for the stated feature. Avoid persisting secrets or unnecessary identifiers.

## 3. Local storage

- Keep screenshots inside the app-managed private storage area.
- Validate file paths before deletion; never delete arbitrary user files.
- Handle missing files and invalid metadata safely.
- Report save failures accurately.
- Define retention and deletion behavior before introducing multi-image history.

## 4. External services and Snack

- A Snack project is accessible to people who obtain its shareable link. Do not treat the link as an access-control boundary.
- Do not place credentials, private keys, private screenshots, account details, or other confidential content in a Snack.
- The publishing process should contain only demo application source and non-sensitive configuration.
- Before adding any image upload or remote analysis, record the destination, legal/operational basis, retention, access controls, and user-facing consent.

## 5. Repository hygiene

Never commit:
- real user trading screenshots unless explicitly requested and sanitized;
- broker passwords, account numbers, API secrets, access tokens, signing keys;
- device identifiers or unnecessary personal data;
- production data dumps.

Use environment secrets for CI credentials. Redact logs. Review every diff before committing.
