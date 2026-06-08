# Changelog

All notable changes to this project will be documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [1.0.2] - 2026-06-09

### Fixed
- GitHub Actions publish workflow updated: added `--ignore-scripts` to bypass `prepublishOnly` hook, updated action versions to `checkout@v4.2.2` and `setup-node@v4.4.0` for Node.js 24 compatibility, added `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24` env var.
- npm provenance now active, all future releases published via GitHub Actions with cryptographic provenance statement.

---

## [1.0.1] - 2026-05-01

### Fixed
- Added missing `RapidPro.node.json` codex file required for n8n node registration.
- Added missing `RapidPro.node.ts` entry point.
- README rewritten for clarity and correct API documentation.

---

## [1.0.0] - 2026-03-07

### Added
- **Contact resource** Create, Update, Get, Get Many, Delete. Supports custom fields, language, group membership, and lookup by UUID or URN.
- **Group resource** Create, Get Many with name filter.
- **Flow resource** Get Many, Start. Supports contact and group targeting with injectable extra variables.
- **Message resource** Send (direct SMS or WhatsApp), Get Many with direction/date filters.
- **Broadcast resource** Create (mass message to contacts, groups, or URNs), Get Many.
- Automatic phone number normalization: `+250788123456` → `tel:+250788123456`.
- Cursor-based pagination on all list operations via `rapidProApiRequestAllItems`.
- Basic Auth credential with `/api/v2/org.json` connectivity test.
- `usableAsTool` flag for AI Agent workflows.