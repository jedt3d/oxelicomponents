# Publish `oxelicomponents` to npmjs.com

Pipeline: [`.github/workflows/publish.yml`](../.github/workflows/publish.yml)  
Triggers: push tag `v*` only (e.g. `v0.0.2`). No manual `workflow_dispatch`.

## One-time setup (owner)

### A. npm account

1. Create / sign in at [npmjs.com](https://www.npmjs.com/)
2. Enable 2FA on the account

### B. First publish auth (pick one)

**Option 1 — classic token (simplest first ship)**  
1. npmjs.com → Access Tokens → **Granular Access Token** with **publish** on `oxelicomponents` (or automation token)  
2. GitHub repo → Settings → Secrets and variables → Actions → New secret  
   - Name: `NPM_TOKEN`  
   - Value: the token  
3. After the first version is on npm, switch to Option 2 and you can delete the secret

**Option 2 — Trusted Publishing (OIDC, preferred)**  
Requires the package to exist on npm (usually after one token publish), then:

1. npmjs.com → package `oxelicomponents` → Settings → **Trusted Publisher**  
2. GitHub Actions:  
   - Organization or user: `jedt3d`  
   - Repository: `oxelicomponents`  
   - Workflow filename: `publish.yml` (filename only)  
3. Allow `npm publish` for that publisher  
4. Remove `NPM_TOKEN` from GitHub once OIDC works (workflow keeps `id-token: write`)

Provenance is automatic with trusted publishing on a public repo.

### C. Package is public

`package.json` must **not** have `"private": true`. `publishConfig.access` is `public`.

## Cut a release

1. Bump `version` in `package.json` (semver)  
2. Commit on `main`  
3. Tag and push:

```bash
git tag v0.0.2
git push origin v0.0.2
```

Tag **without** the `v` must equal `package.json` `version` (`v0.0.2` ↔ `0.0.2`). The workflow fails if they differ.

4. Watch [Actions → Publish](https://github.com/jedt3d/oxelicomponents/actions)

## Art / licence reminder

Oxeli Chess (game + physical board) designed by **Mr. Prinya Rojarayanont**.  
Figma Community: [Oxeli Chess — Game Design](https://www.figma.com/community/file/1708360762372321742/oxeli-chess-game-design).

Code is MIT. Piece outlines and the Oxeli name belong with the game’s designer — confirm art licensing before treating a public npm release as final product art.
