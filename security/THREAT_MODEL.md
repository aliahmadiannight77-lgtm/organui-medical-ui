# Threat model

## Assets

- Browser preferences stored in `localStorage`.
- 3D model URLs and model attribution.
- Static application deployment and GitHub workflow secrets.

## Trust boundaries

- 3D assets are fetched from pinned jsDelivr commits or `organui.com`.
- URL query parameters select an anatomy model and must be validated against the local catalog.
- Clipboard and external links use browser APIs and require explicit user actions.
- No patient data, authentication, database, or application API is intentionally present.

## Main risks

- Supply-chain changes in npm dependencies or remote model assets.
- Unsafe browser state or malformed URL parameters.
- Untrusted or corrupted persisted JSON.
- Secret exposure in build output or workflow logs.
