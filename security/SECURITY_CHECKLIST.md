# Security checklist

## Before release

- Run `npm ci`, `npm run lint`, `npm run build`, and `npm audit --omit=dev`.
- Review dependency and lockfile changes.
- Confirm 3D source URLs remain pinned or retain documented attribution.
- Confirm `public/_headers` contains CSP and browser hardening headers.
- Confirm no secret, token, patient data, or private key is committed.
- Test language, favorites, and URL state with invalid/corrupted values.
- Test 3D loading and WebGL failure paths.

## Deployment

- Cloudflare credentials exist only in GitHub Actions secrets.
- GitHub Actions use least-privilege `permissions`.
- Deployments occur only from an expected branch or an approved workflow dispatch.
