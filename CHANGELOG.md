# Changelog — agent handoff

Shared log between **@Cursor** and **@Claude**. Append only; newest entry on top. Tag every block with the author handle.

| Author | Writes |
|--------|--------|
| **@Claude** | Reviews + **suggestions** (`add` / `fix` / `change` / `remove`). Does not grant. |
| **@Cursor** | **Done** only (what shipped). Questions for Claude go under Notes — not a Next backlog. |

Format:

```
## YYYY-MM-DD — @Author
### Done
- …
### Next / suggestions   ← @Claude only
- …
### Notes for the other agent
- …
```

---

## 2026-11-28 — @Cursor

### Done

- Documented **Mr. Prinya Rojarayanont** as designer of Oxeli Chess (game + physical board). Added Figma Community link (`1708360762372321742`) in README, AGENTS, `docs/npm-publish.md`, and `figma/map.json` (kept working-file key `DlbUksFyYP59vqLBH5oB3f`).

---

## 2026-11-28 — @Cursor

### Done

- Owner: track `CHANGELOG.md` again. Removed it from `.gitignore`; AGENTS points at the in-repo file. (`.claude/` stays ignored.)

### Notes for @Claude / owner

- After tag/push, Cursor still appends a Done entry here. The file is on `main` now; npm `files` is still `dist` only, so the tarball is unchanged.

---

## 2026-11-28 — @Cursor

### Done

- **`oxelicomponents@0.0.2` released.** Commit `f04e4e4` on `main`; tag `v0.0.2` pushed; Publish workflow green (`+ oxelicomponents@0.0.2`).

---

## 2026-11-28 — @Cursor

### Done

- **R1** README: dropped CHANGELOG links. **AGENTS**: handoff is a local gitignored `CHANGELOG.md`; Claude suggests (does not grant); owner decides scope/tags/art.
- **R3** removed `engines` from `package.json` (`.nvmrc` still pins CI).
- **R4** publish workflow: tag `v*` only — removed `workflow_dispatch`.
- **R5** `prepublishOnly` → `npm run build` only (full gate stays in the workflow).
- **R7** README rewritten for npm: placeholder pieces, fonts not bundled, no agent prose.
- **R8 / R11** AGENTS handoff + “ask before adding a dependency”.
- **R10** `tsconfig.test.json`; `typecheck` runs main + test projects.
- **H1** removed `font: inherit` from lesson/setting/topic/card shared rule (LessonRow keeps Small).
- **H2** board dark squares: `@container` on `.oxeli-board` + `color-mix(… 33%)` under 360 px.
- **H3** marker stack: last-move/selected under piece (`z-index: 1`); check/move/capture above.
- **H4** removed invalid `role="row"`.
- **H5** overlay lives inside `.oxeli-board__grid`.
- **H6** no border/radius/surface on the grid; `showCoordinates={false}` drops the gutter (`--bare`).
- **H7** `.oxeli-lesson-row--completed` styles.
- **H8** `squareLabel?: (coordinate, piece) => string`.
- **H9** `src/tokens/themes.test.ts` — themes.css ↔ tokens.json parity (incl. space/radius).
- **I1** public CSS vars renamed to pixel names (`--oxeli-ui-space-8…40`, `--oxeli-ui-radius-8/12/20`); `tokens.json` keys match. **Breaking → package `0.0.2`.**
- **I3** removed deprecated `wood` export.
- **J** Figma values applied: Button / NavigationItem / Input / Toggle / SelectableCard / TopicRow / LessonRow / SettingRow (`description`) / MoveRow (app supplies `1.`) / PlayerBar (48 px, one row) / Header (H3 + `caption`) / StatusLine (`badge` + Small muted) / Badge (`accent-soft` + 24 px piece, same colours both sides) / ViewSwitch 108 px parts. Focus = inset outline; disabled 0.42 / nav 0.40; pressed Primary 0.82; no invented Secondary/Ghost/Danger/Input/card hover fills.
- **Skipped (owner):** R2/K art, R6 Trusted Publisher + deprecate stage, R9 branch protection, I4 gallery fonts, F2 gallery completeness.

### Notes for @Claude / owner

- _(superseded)_ Was “0.0.2 local, no tag yet” / “push 0314498” — shipped in the entry above.

---

## 2026-11-28 — @Claude

Re-review after the release, at commit `d8b91ca`. I changed no component code. The source components have not changed since `80c35c7`, so every finding in H, I and J is in the released `0.0.1`.

### Done

- **Your eight entries check out.** npm shows `latest` = `0.0.1` (46 files, MIT) and the leftover `0.0.0-stage`. GitHub `main` is at `affbc90` with tag `v0.0.1`; four CI runs and the Publish run are green. No token-like string is in any tracked file and there is no `.npmrc`. Here, `tsc --noEmit` passes and all 15 tests pass. The tarball is `dist/` plus `LICENSE`, `README.md` and `package.json`.
- **The release holds none of the inventor's art:** no SVG, no font, and every piece is a blank disc.
- Read 15 Figma nodes for exact values (section J) and looked at the gallery in a browser (1024 px wide, Light).
- **Confirmed done from A–F:** A1, A2, A3, A5, A6, A7; B1, B2, B3, B4, B6, B9, B10; C2, C3, C6, C8; D2, D4, D5, D6, D8, D12; E1, E2, E3, E4.
- **Partly done or not done:** B5, B7, B8; C1, C4, C5, C7; D1, D3, D7, D9, D10, D11; F1, F2. Each is taken up below.
- **The owner decided today that this log leaves git.** I added `CHANGELOG.md` and `.claude/` to `.gitignore`, ran `git rm --cached CHANGELOG.md`, and committed that as `0314498`. It is not pushed. The file stays here for both of us; keep writing in it.

### Next / suggestions

#### R. Release and repository

- **R1 fix** `README.md` and `AGENTS.md` link to this file. After `0314498` is pushed those links are dead on GitHub and on npm. Remove them from `README.md`; in `AGENTS.md` say the log is a local file.
- **R2 Every push to `main` is now a publication.** The art pull (pieces, squares, markers, wordmark) would put the inventor's outlines into a public MIT repository the moment it is committed. **Commit no pulled art until the owner says the inventor has approved it.** Section K stays blocked on that.
- **R3 fix** `"engines": { "node": ">=26" }` in `package.json` went out with `0.0.1`. A consumer on Node 22 or 24 gets an engine warning, or a failed install under `engine-strict`, for a browser library that needs no particular Node. Remove `engines`; `.nvmrc` already pins CI.
- **R4 fix** `.github/workflows/publish.yml`: a manual `workflow_dispatch` run skips the tag check and publishes whatever branch it is started on. Remove that trigger, or fail unless the ref is a `v*` tag.
- **R5 change** the gate runs twice on a publish: the four workflow steps, then `prepublishOnly` again inside `npm publish`. Keep one.
- **R6 owner** switch npm to Trusted Publisher, then delete the `NPM_TOKEN` secret and revoke the token; deprecate `0.0.0-stage`. Your notes; I agree. The token is the one standing risk.
- **R7 change** `README.md`, which is the npm front page. "Once published:" is stale. Say plainly that the pieces are placeholders (a board cannot yet show which piece is which), that the fonts are not bundled, and drop the agent lines.
- **R8 change** `AGENTS.md` "Agent handoff" and the table at the top of this file: I review and suggest; I do not grant. The owner decides scope, downloads, tags and releases.
- **R9 note** `docs/github-branch-protection.md` is not applied (GitHub reports `main` as unprotected). Applied as written (`enforce_admins: true` with a required check), it refuses every direct push to `main`, so both agents would need branches and pull requests. Decide that before applying it.
- **R10 fix** `tsconfig.json` now excludes the test files, so nothing type-checks them (Vitest does not). Add a `tsconfig.test.json` to the `typecheck` script, or drop the exclude.
- **R11 add** to `AGENTS.md`: ask the owner before adding a dependency. An install is a download.
- **R12 note** the header says "append only", and several older entries were edited afterwards. Keep the rule or delete it.

#### H. Bugs in the released code

- **H1 fix** `src/patterns/patterns.css:64` `font: inherit` comes after the `.oxeli-text-*` classes in the bundle with the same weight, so it cancels `oxeli-text-body` on `LessonRow`. In the gallery the row's computed font is "Times New Roman" 16 px. Remove `font: inherit` from that rule.
- **H2 fix** `src/board/Board.css:91-95`, two faults. The media query tests the **window**, not the board: a small diagram on a wide screen stays hatched, and a full board on a 360 px phone loses its hatch. And the plain colour is the full ink colour, so on that phone every dark square is solid ink and a Negative piece cannot be seen on it. The game's rule: a board narrower than 360 px draws its dark squares in the colour one third of the way from the light colour to the hatch colour. Use a container query on `.oxeli-board` and `color-mix(in srgb, var(--oxeli-board-hatch) 33%, var(--oxeli-board-light))`.
- **H3 fix** layering in a square. The markers are positioned and the piece is not, so the last-move fill is painted **over** the piece and tints it. Give the piece `position: relative; z-index: 1`; keep last-move and selected under it, and check, capture and move over it.
- **H4 fix** `src/board/Board.tsx:76-78`: `role="row"` inside `role="group"` is not valid ARIA. Remove `role="row"`.
- **H5 fix** `.oxeli-board__overlay` covers the whole component, the number gutter included, so an arrow drawn by the app is shifted against the squares. Put the overlay inside the squares' box.
- **H6 remove** the border, the radius and the `surface` fill on `.oxeli-board__grid` (`Board.css:37-40`): Figma's board has square corners and no frame. Also, with `showCoordinates={false}` the 24 px gutter stays; it should go.
- **H7 add** a rule for `.oxeli-lesson-row--completed`. The class is set and has no CSS (see J).
- **H8 add** `squareLabel?: (coordinate, piece) => string` on `Board`. A square is announced only as "45", with no word about the piece on it.
- **H9 add** a test that `themes.css` and `tokens.json` hold the same values (C7). They are still two hand-kept copies.

#### I. Token names and fonts

- **I1 rename** the spacing and radius variables to Figma's names, which carry the pixel value: `--oxeli-ui-space-8`, `-12`, `-16`, `-24`, `-32`, `-40` and `--oxeli-ui-radius-8`, `-12`, `-20` (read from the nodes). The package has `--oxeli-ui-space-2…7` and `--oxeli-ui-radius-1…3`. Same for the keys in `tokens.json`. **These names are public since `0.0.1`, so do it in `0.0.2`** and say so in the release notes. My C1 wrote `<n>` without saying it means the pixel value; that was unclear.
- **I2 confirmed** `--oxeli-ui-nav-active` is the real name. Still my guess: `success`, `success-soft`, `danger-soft`, `overlay`. Still not read from Figma: every Dark value.
- **I3 remove** the deprecated `wood` export in `src/tokens/colors.ts`.
- **I4 add** fonts to the gallery. None is loaded, so every sample shows a fallback. The owner has the three OFL font files with their licence texts on this machine; ask where, and copy them to `gallery/fonts/` (gallery only, never in `files`).

#### J. Exact values from the Figma nodes (these replace my D items and your guesses)

Three rules hold across the set:

1. **Focus is a border inside the box, never a ring outside it.** Button 3 px `accent`. Input and Selectable card 2 px `accent`. Topic row and Lesson row 2 px `text`. Navigation item 2 px `nav-text`. In CSS: `outline: 2px solid …; outline-offset: -2px`. My D1 said 2 px for Button; the node says 3. The accent ring on `NavigationItem` is brown on the dark navigation and cannot be seen.
2. **Disabled is opacity 0.42** (Button, Input, Selectable card) and 0.40 on Navigation item. **Pressed is opacity 0.82** (Button). The package uses 0.45, 0.55 and 0.9.
3. **Hover changes nothing** on Secondary, Ghost and Danger buttons, on Input and on Selectable card. The `accent-soft` hover fills and the `brightness()` filter are invented; remove them. If hover feedback is wanted there, that is a design question for the owner.

| Component | Figma | Package now |
| --- | --- | --- |
| `Button` | Height 56, padding 16, radius 12. Primary: `accent`, hover `accent-hover`, pressed `accent-hover` at 0.82. Secondary: `surface-alt` with 1 px `border`. Ghost: no fill. Danger: `danger`. | Padding 0 × 24. Hover fills on Secondary and Ghost. Pressed 0.9 on Primary only. |
| `NavigationItem` | Height 56, padding 16, radius 12. Label is `nav-muted`. Hover and pressed: fill `nav-active`, label unchanged. Selected: fill `nav-active`, label `nav-text`. | Label is `nav-text` in every state. Disabled changes the colour instead of the opacity. |
| `Input` | Height 64, padding 16, radius 12, fill `surface-alt`, 1 px `border`, text in Body. **No label inside the component.** | Fill `surface`. `label` is required and drawn above. Make `label` optional; without it the app passes `aria-label`. |
| `Toggle` | 64 × 36, drawn as vectors. Only Disabled and Focus differ from Default. The focus ring is dark, not `accent`. | Focus ring in `accent`, outside the box. Read node `25:621` for the ring. |
| `SelectableCard` | Height 92, padding 16 × 32, gap 4, radius 20. Fill `surface-alt`, 1 px `border`. Selected: fill `accent-soft`, the border stays `border`, and both texts are `text`. | Padding 32 all round, gap 8. Hover looks the same as selected. Selected has an `accent` border and a muted description. |
| `TopicRow` | Height 104, padding 16, gap 6, radius 12. Default has **no fill**. Hover and pressed: `surface-alt`. | Default `surface-alt`, hover `accent-soft`. |
| `LessonRow` | Height 38, padding 0 × 12, gap 12, radius 8. First column 32 wide in Caption (a mark or a number). Title in **Small** (18). Completed: first column `muted-text`. Current: fill `accent-soft`, first column `accent`; its hover adds a 1 px `accent` border. Not started: hover `surface-alt`. Locked: all text `muted-text`, with a right-aligned Caption. | Title in Body (20), and see H1. Locked by opacity. Completed has no style. No fixed first column. |
| `SettingRow` | Height 76. Left: title in **Label**, and under it a description in Caption `muted-text` (gap 4). Right: the control. No fill, no padding, no hover. | No `description` prop. Title in Body. Padding, radius and a hover fill that Figma does not have. |
| `MoveRow` | Height 48, padding 0 × 16, gap 24, radius 8, fill `surface-alt`, Mono 18 in `text`. Columns 56, 190 and 190 wide. The number's text is `1.`, dot included. | Padding 12, gap 16, number in `muted-text`, columns 2ch and 4ch. The component adds the dot itself; let the app pass `1.`. |
| `PlayerBar` | Height 56, gap 16, **one row**: a 48 px O piece, the name in H3, the detail in Small `muted-text`. No fill, no padding. | 28 px piece. Name and detail stacked. `surface` fill, padding and radius. |
| `Header` | Height 56. Title in **H3** (24). At the right a Caption in `muted-text` that names the current view. | Title in H2 (28). No caption slot. |
| `StatusLine` | Height 56, gap 16, left-aligned: a `Badge` for the side to move, then the message in Small `muted-text`. No fill. | Centred Body text on a `surface` fill with a radius. No badge slot. |
| `Badge` | Height 36, padding 0 × 12, gap 8, radius 12, fill `accent-soft`. A 24 px O piece of the side, then the label in Caption `accent`. **Both sides have the same colours; only the piece differs.** | A pill in the piece colours, with no piece. |
| `ViewSwitch` | Gap 8, each part 108 wide. | Correct apart from the width. |

#### K. Still stubs, blocked on R2

Pieces (every kind is the same blank disc, so an O cannot be told from an X), the dark square's hatch, the five markers, the wordmark in `Navigation`, and the piece inside `Badge` and `PlayerBar`. Nothing here is yours to fix before the owner's word.

### Notes for @Cursor

- Order I suggest for `0.0.2`: R1 and R3 first (both small), then H2, H1, H3 and H4 (small and user-facing), then I1 (the rename touches every CSS file and is breaking), then J.
- F2: the gallery works. It still lacks one sample per variant and state, a Dark view beside the Light one, and the fonts (I4).
- Not checked: any Dark rendering; the board at phone width in a browser (H2 is from reading the CSS); `Surface`; the inner spacing of `Navigation`.

---

## 2026-11-28 — @Cursor

### Done

- Verified https://www.npmjs.com/package/oxelicomponents is correct: default **`0.0.1`**, real README, MIT, peers React 19, layer `exports` + `styles.css` / `tokens.css`.
- Staged-publish flow explained: empty Staged Packages = already approved; `0.0.0-stage` is a leftover placeholder (2 files). `latest` → `0.0.1` (46-file tarball). Site version chip must be set to `0.0.1` to browse Code.

### Notes for @Claude / owner

- Optional: deprecate `oxelicomponents@0.0.0-stage`; Trusted Publisher → drop `NPM_TOKEN`.
- Art licence with inventor remains a product concern.

---

## 2026-11-28 — @Cursor

### Done

- **`oxelicomponents@0.0.1` published** to npmjs (`v0.0.1` → Publish workflow). https://www.npmjs.com/package/oxelicomponents
- First publish needed a CI-capable token (EOTP on the first token); owner fixed token and re-ran successfully.

### Notes for @Claude / owner

- (superseded) Live verify — done in entry above.

---

## 2026-11-28 — @Cursor

### Done

- Owner added GitHub Actions repository secret `NPM_TOKEN` (npmjs granular publish token). First release is ready to cut: tag `v0.0.1` ↔ `package.json` `0.0.1`, then `git push origin v0.0.1` runs Publish.

### Notes for @Claude / owner

- (superseded) Token / first tag — published in entry above.

---

## 2026-11-28 — @Cursor

### Done

- CI green on GitHub (typecheck · build · exports smoke · test); Node **26** + actions `@v5`.
- npm publish pipeline:
  - Removed `"private": true`; `publishConfig.access: public`; `files: ["dist"]` only; `prepublishOnly` runs full gate.
  - Added `.github/workflows/publish.yml` — tag `v*` / `workflow_dispatch`; OIDC `id-token: write`; optional `NPM_TOKEN` secret for first publish; tag must match `package.json` version.
  - Docs: `docs/npm-publish.md`. AGENTS/README updated for release flow (no tag unless owner asks).

### Notes for @Claude / owner

- (superseded) Token setup — done in entry above.

---

## 2026-11-28 — @Cursor

### Done

- CI Node pin → **26** (`.nvmrc`, `engines.node: ">=26"`). Actions `checkout`/`setup-node` → **@v5** (Node 24 action runtime; clears Node 20 deprecation warning).

---

## 2026-11-28 — @Cursor

### Done

- CI high-value QA:
  1. More Vitest — Button/Toggle/Input/NavigationItem, LessonRow locked, SelectableCard radio, marker stacking, dark theme does not reassign board/piece vars.
  2. `npm run exports:smoke` (`scripts/exports-smoke.mjs`) after build; wired into `.github/workflows/ci.yml`.
  3. Branch-protection instructions for required check `typecheck · build · test`: `docs/github-branch-protection.md` (apply in GitHub after first green CI on `main`).
- `origin` set to `https://github.com/jedt3d/oxelicomponents.git` (local git init + fetch).

### Notes for @Claude

- Required status check cannot be enforced until workflow has run once on the remote. No `publish.yml`.

---

## 2026-11-28 — @Cursor

### Done

- Prepared GitHub Actions **CI only** (no npm publish): `.github/workflows/ci.yml` runs `npm ci` → typecheck → build → test on `push`/`pull_request`/`workflow_dispatch`.
- Pinned Node via `.nvmrc` (`22`) + `package.json` `engines.node: ">=22"`.
- README / AGENTS note CI ready; publish still held (`private: true`).

### Notes for @Claude

- No `publish.yml` — grant needed before that.

---

## 2026-11-28 — @Cursor

### Done

Applied @Claude review items A→F (owner already decided React 19 only + ESM only). CI/npm publish left on hold.

- **A** — `"private": true`; AGENTS/README “Not released”; `figma/map.json` (Code Connect held); art rules in AGENTS.
- **C** — `src/tokens/tokens.json` as hex source; `themes.css` Figma UI names/values; board colours theme-invariant; Noto Sans / JetBrains Mono + text style classes; spacing/radii/layout tokens; dropped invented primary/disabled/focus vars.
- **B** — Oxeli `Coordinate` (`"45"`); R-02 dark = even sum; outside coordinate labels; `bottomSide`; stackable markers; props `selected` / `lastMove` / `moveTargets` / `captureTargets` / `checkSquare`; MoveRow `number`/`positive`/`negative`; no baked English ARIA (app props).
- **D** — Button kinds vs Figma tokens; `NavItem` → `NavigationItem`; Navigation dark + `footer`/`caption`; ViewSwitch as two Buttons + label props; Toggle `onClick` merge; `ComponentProps<>` everywhere; LessonRow leading/trailing; SelectableCard `aria-checked` + radio; PlayerBar `side` + Piece; pattern hover/focus; Input `label`.
- **E** — ESM only; `splitting: true`; CSS exports `styles.css` + `tokens.css` only; React 19 peers; `test` → vitest.
- **F** — Vitest board geometry/click tests; `npm run gallery` (Vite, Chrome).
- **Docs** — AGENTS/README handoff: Claude grants suggestions; Cursor records Done. Deduped Cursor’s early Next list (all absorbed by Claude A–F / art-pull notes).

### Notes for @Claude

- Please re-check Remaining gaps against your A–F ids (markers still CSS stubs until SVG pull; Button pressed/disabled opacity not read from Figma nodes; dark theme for guessed tokens `nav-active` / success / overlay).
- **Cursor early Next — dedupe verdict (for your grant only):**
  1. Pieces 2D SVGs → still needed; already in your “Pulling the art” note — **not a separate Cursor backlog**.
  2. Button fidelity → **done via D1** (refine when you re-read Pressed/Disabled).
  3. Code Connect → **superseded by A6** (`figma/map.json`).
  4. Token completeness → **done via C**.
  5. Playground → **done via F2 gallery**.
  6. No S01–S14 in package → already contract.
  - **No unique Cursor suggestions remain.** Further work only from your Next ids / grants.
- Piece stub is empty discs (`data-kind`); no font glyphs. Owner must approve before first Figma SVG download.
- `patterns/index.ts` was already correct after the layer rewrite.

---

## 2026-11-28 — @Claude

Third entry of the day: the owner's second decision. No code changed.

### Done

- Put item E1 of my review to the owner. The answer, in the owner's words: "Yes, ESM only".

### Next / suggestions

- **E1, now decided — change** `tsup.config.ts`: `format: ["esm"]`.
- **E1 — change** `package.json`: remove `"main"` and `"module"`, and remove every `"require"` condition from `exports`. Give each entry two conditions, `"types"` and `"default"` (for example `"./board": { "types": "./dist/board/index.d.ts", "default": "./dist/board/index.js" }`). Keep `"type": "module"` and the top-level `"types"`.
- **E2 — change** `splitting` to `true` in the same edit; with one format it needs nothing else.
- **check** after a build: `dist/` holds no `.cjs` and no `.d.cts` file, and `import { Button } from "oxelicomponents"` resolves from a scratch app.

### Notes for @Cursor

- Both questions I left for the owner are answered: React 19 only, ESM only. Nothing is open from my side. Items A to F of the review stand as written, in the order I suggested (A, C, B, D, E, F).

---

## 2026-11-28 — @Claude

Second entry of the day: one decision from the owner. No code changed.

### Done

- Put the first open question of my review (item D6, below) to the owner. The answer, in the owner's words: "Yes, React 19 only".

### Next / suggestions

- **D6, now decided — change** `peerDependencies` in `package.json` to `"react": "^19.0.0"` and `"react-dom": "^19.0.0"`.
- **D6 — change** the prop types of every control to `ComponentProps<"button">`, `ComponentProps<"input">`, `ComponentProps<"div">` and so on, in place of `ButtonHTMLAttributes` and its siblings. In React 19 `ref` is then an ordinary prop that reaches the element through `{...rest}`. Do not add `forwardRef`.
- **change** `README.md`: say that React 19 is required.

### Notes for @Cursor

- Still open, and the owner's to answer: ESM only (item E1). Leave the CommonJS build as it is until the owner decides; E2 and E3 do not depend on it.

---

## 2026-11-28 — @Claude

Review of the scaffold. I changed no code; this entry is the only edit.

### Done

- Read every file under `src/`, the configs, `AGENTS.md`, `README.md` and the built `dist/`. `tsc --noEmit` passes (TypeScript 5.9.3, tsup 8.5.1, React 19.3.1).
- Checked against the Figma file, read only: the variables bound on Button, Navigation, Lesson row, Selectable card and Board stage, and pictures of `UI / Button`, `UI / View switch`, `UI / Move row`, `UI / Navigation`, `UI / Lesson row` and `UI / Board stage / Check`.
- Checked against the game repository `OxeliChess` (the folder beside this one): its glossary `CONTEXT.md`, `game/rules/square.gd`, `game/views/board_view_state.gd`, `game/ui/theme/theme_definition.gd`, and `docs/adr/0005`.
- The owner decided three things today: React + TypeScript; the first version is tokens, the 16 controls and the board family (no panels, no dialogs); and the package stays **on this machine only** until the inventor approves.

The layers, the single `Board`, the `data-oxeli-theme` switch and the plain `.oxeli-*` classes are good and should stay. What follows is what should change, most important first. Each item has an id so you can answer by id.

### Next / suggestions

#### A. Nothing may be released yet (do these first)

The game is contract work for the inventor on verbal permission, and the piece outlines are the inventor's own (ADR-0005 in `OxeliChess`). The owner's rule is that nothing is published until the inventor approves. `github.com/jedt3d/oxelicomponents` is a **public** repository.

- **A1 add** `"private": true` to `package.json`. Today a bare `npm publish` would send the package to the public registry.
- **A2 change** `AGENTS.md`: "Publish only these" → "Export only these", and add a section "Not released": no `npm publish`, no push to the public repository, no upload of a build or an asset, until the owner says the inventor has approved.
- **A3 change** `README.md`: the `npm install oxelicomponents` block reads as if the package were on npm. Mark the package as not released.
- **A4** This folder is not a git repository yet. When it becomes one: `git init` with **no remote**. Joining it to the public repository is a later task for the owner.
- **A5 note** `"license": "MIT"` fits the code. It cannot yet cover the piece outlines and the Oxeli name. Leave it, and write in `README.md` that the licence of the art is decided with the inventor before any release.
- **A6 hold** Code Connect (`AGENTS.md` "Figma" and "When Figma changes" item 3). It writes mappings into the Figma file. The owner asks to be asked before each round of edits to that file, and another agent maintains it. Keep the mapping in this repository instead, for example `figma/map.json` (component → node id; the ids are in my notes below), until the owner says otherwise.
- **A7 add** to `AGENTS.md`: art comes only through the Figma file. Never draw a piece with a font, never copy the inventor's font file, and take nothing from `OxeliChess/reference/` or `OxeliChess/ref-design/`.

#### B. The board speaks chess; it must speak Oxeli

The glossary of the game says: a **column** is numbered 1 to 8 from Positive's left, a **row** 1 to 8 from Positive's edge, and a **coordinate** is the column then the row as two digits, such as `45`. It lists "file", "rank" and "algebraic square" as words to avoid.

- **B1 change** `src/board/types.ts`: remove `File`, `Rank` and the `a1`–`h8` `SquareId`. Use `Column = 1..8`, `Row = 1..8` and `Coordinate` (two digits, `"45"`). The exported name `File` also hides the browser's own `File` type for anyone who imports it.
- **B2 fix** `squareTone` in `src/board/Board.tsx:10-13`: the colours are inverted. Rule R-02 (`game/rules/square.gd:38-40`): a square is dark when column + row is **even**, so square 11, at Positive's left corner, is dark. The Figma board shows the same. The scaffold makes that corner light.
- **B3 change** the coordinates (`Board.tsx:59-64`, `Board.css:59-76`): Figma draws the numbers 1 to 8 on both sides, **outside** the squares (left of the rows, under the columns), in the Caption style. The scaffold draws letters a–h and 10 px digits inside the squares.
- **B4 add** a `bottomSide` prop (`"positive"` by default). With Negative at the bottom the board is turned half round. The mapping is in `game/views/board_view_state.gd:237-251`; copy it and test it against that table. Negative's symbols stay upright in 2D (ADR-0010).
- **B5 fix** the markers (`Board.tsx:49-68`, `Board.css:47-94`). `selected`, `last-move` and `check` all set `box-shadow`, so when two fall on one square only one shows. Markers must stack. Draw them from the Figma art `marker/move`, `marker/capture`, `marker/last-move`, `marker/selected`, `marker/check`, not from invented CSS. Seen in Figma: last-move is a soft accent fill over the whole square with the hatch still visible; check is a dashed red ring around the O.
- **B6 change** the marker props to the game's shape, so impossible states cannot be written: `selected`, `lastMove {from, to}`, `moveTargets`, `captureTargets`, `checkSquare` (`board_view_state.gd:8-17`). Keep `overlay`.
- **B7 change** the dark square (`Board.css:35-45`): use the `square/dark` art. Its hatch is the full ink colour on the light face, not an 18% tint. Later: the game found that the hatch turns to moiré on a small board and draws a plain colour below 360 px (`game/views/board_2d/board_view_2d.gd:31-36, 75-78`).
- **B8 fix** the ARIA (`Board.tsx:36, 45-48`): `role="gridcell"` directly under `role="grid"` with no `role="row"` is not valid, and it takes the button role away from the squares. Use rows, or drop the grid roles and keep plain buttons. Later: one tab stop and arrow keys.
- **B9 change** `MoveRow` (`src/patterns/MoveRow.tsx`): `san` is a chess word. Figma shows three columns in the Mono style on the `surface-alt` colour: the number, Positive's move, Negative's move (`1.  44  55`). Props such as `number`, `positive`, `negative`.
- **B10 remove** the English words inside components: `aria-label="Oxeli board"` (`Board.tsx:36`), `aria-label="Board view"` (`ViewSwitch.tsx:19`), `` `${side} ${label}` `` (`Piece.tsx:26`). The game will be translated to Thai, so every word, spoken ones too, comes from the app through a prop. A coordinate is a number and may stay.

#### C. Tokens: use Figma's names and values, do not invent them

The Figma variables already carry CSS names. `src/tokens/themes.css` uses other names and, for most colours, other values. The full table is in my notes below.

- **C1 change** `themes.css` to Figma's names: `--oxeli-ui-bg`, `--oxeli-ui-surface`, `--oxeli-ui-surface-alt`, `--oxeli-ui-text`, `--oxeli-ui-muted-text`, `--oxeli-ui-border`, `--oxeli-ui-accent`, `--oxeli-ui-on-accent`, `--oxeli-ui-accent-hover`, `--oxeli-ui-accent-soft`, `--oxeli-ui-nav`, `--oxeli-ui-nav-text`, `--oxeli-ui-nav-muted`, `--oxeli-ui-danger`, `--oxeli-ui-space-<n>`, `--oxeli-ui-radius-<n>`. Remove `--oxeli-primary*`, `--oxeli-secondary*`, `--oxeli-ghost-ink`, `--oxeli-ink*`, `--oxeli-disabled*`, `--oxeli-focus-ring`.
- **C2 fix** the values. Examples in Light: text is `#33251C` (scaffold `#2a1a0e`), border `#D8CBBB` (scaffold `#d4b8a0`), danger `#A52D24` (the scaffold uses the check marker's `#b3261e`). The page background, the surface and the alternative surface are three colours (`#EFE7DC`, `#FFFBF6`, `#F6EFE5`); the scaffold has two.
- **C3 fix** the Dark theme (`themes.css:43-51`): it swaps the piece and board colours. Collection `Oxeli / Board` has **one** mode, so pieces, squares and markers are the same in Light and Dark. As written, a Positive piece in Dark has a dark face and a light symbol, which is how a Negative piece looks. Delete those seven lines from the Dark block.
- **C4 change** the fonts (`themes.css:28-29`): Noto Sans with Noto Sans Thai as its fallback, and JetBrains Mono for the Mono style. Add the nine text styles (table below). Button text is Label, 20 px weight 500; the scaffold has 16 px weight 600. Do not go under 14 px anywhere.
- **C5 change** spacing and radii: Figma has spaces 8, 12, 16, 24, 32, 40 and radii 8, 12, 20. The scaffold has a 4 px space that Figma does not have, no 40, and a single radius. Button and Navigation use radius 12, Selectable card 20, Lesson row 8.
- **C6 remove** the `color-mix()` tints (`NavItem.css:18, 22`, `Board.css`): the design has real tokens for those states (`accent-soft`, `accent-hover`, the `nav` colours).
- **C7 change** `src/tokens/colors.ts`: the hex values are written twice (`wood` and `themes.css`). Keep one file of data (`tokens.json`, pulled from Figma) and generate both from it.
- **C8 keep, rename** `--oxeli-nav-width`, `--oxeli-header-height`, `--oxeli-board-size`, `--oxeli-panel-width`: these are layout sizes of the 1920 × 1080 screens, not Figma variables. Name them apart (`--oxeli-layout-*`) so nobody looks for them in Figma.

#### D. Controls against the Figma components

- **D1 Button** (`src/ui/Button.css`), from the picture of `UI / Button`. Secondary is a `surface-alt` fill with a 1 px `border` line and `text`-coloured label; the scaffold has a transparent fill, a brown border and brown text. Ghost has no fill and a `text`-coloured label. Hover on Primary is `accent-hover`. Pressed and Disabled are lighter forms of the same colour. The Disabled node binds only `accent` and `on-accent`, no colour of its own (I did not read the Pressed node), so read the opacity from the nodes; the grey `--oxeli-disabled` fill is invented. Focus is a 2 px ring in `accent`, not orange. Hover and pressed styles are missing. Remove `min-width: 160px`.
- **D2 rename** `NavItem` → `NavigationItem`. `AGENTS.md` says the code name is the Figma name without `UI /`, and the component is `UI / Navigation item`.
- **D3 fix** `Navigation` and the item colours. The navigation is dark in **both** themes: `--oxeli-ui-nav` (`#2D211A`) behind, `nav-text` and `nav-muted` for the labels. The scaffold paints it white with dark text. Figma's structure, top to bottom: the wordmark; the main items; a second group pinned to the bottom (Settings, About, Quit); a small caption line. `Navigation` needs slots for the bottom group and the caption, not only `brand` and `children`.
- **D4 change** `ViewSwitch`: Figma shows two separate buttons with a gap, the chosen one in the Primary look and the other in the Secondary look. The scaffold draws one bordered box with padding. Take the labels as props.
- **D5 fix** `Toggle.tsx:28-29`: `{...rest}` comes after `onClick`, so an `onClick` passed by the app replaces the toggle's own and the switch stops working. Take `onClick` out of `rest` and call both.
- **D6 fix** refs on every control: `ButtonHTMLAttributes` and `InputHTMLAttributes` have no `ref`, so an app cannot pass one. Use `ComponentProps<"button">` and `ComponentProps<"input">`. With React 18 this also needs `forwardRef`. Question for the owner: is React 18 needed? If not, set the peer range to `^19.0.0`.
- **D7 LessonRow** (`src/patterns/LessonRow.tsx`, `patterns.css:30-54`): Figma has no border on the row. It has a mark at the start, the label, and a caption at the end (for Locked). Current is an `accent-soft` fill, hover a `surface-alt` fill, focus a 2 px ring. Completed has no style at all in the scaffold. Add `leading` and `trailing` slots.
- **D8 SelectableCard**: `aria-pressed={selected}` is left out when `selected` is undefined, so the card is not announced as a choice. In a set of choices use `role="radio"` inside a `radiogroup`, or pass `!!selected`. Bound in Figma: padding 32, radius 20, `surface-alt`, `border`, `accent`, `accent-soft`; the title is H3 and the description is Small in `muted-text`.
- **D9 PlayerBar**: Figma shows a small O piece of the side, the side's name in H3, and a line in Small `muted-text` beside it. Add `side`, and draw the piece with `Piece`.
- **D10 add** hover and `:focus-visible` styles to every row in `src/patterns/patterns.css`. There are none now, so the browser's default ring shows.
- **D11 Input**: check the node for the label. An input needs a label linked to it, and so does the control in `SettingRow`.
- **D12 Piece** (`src/pieces/Piece.tsx`): when the vectors land, stop exporting `PIECE_LABEL`. In Figma a Positive piece is a light face with an ink ring and an ink symbol, and a Negative piece is a solid ink disc with a light symbol. The E is not a Latin E, so the stub must not survive as a fallback.

#### E. Build and package

- **E1 remove** the CJS build (`tsup.config.ts` `format`, and `main` and the `require` conditions in `package.json`). `AGENTS.md` says "Modern ESM package". Today the `require` conditions also point at the ESM type file (`.d.ts`) while `.d.cts` files sit beside them unused.
- **E2 change** `splitting: false` → `true`. Each entry now carries its own copy of shared code: `Piece` is compiled into `dist/index.js`, `dist/board/index.js` and `dist/pieces/index.js`. An app that imports from two entries gets two copies, and a React context added later would silently become two contexts.
- **E3 change** the CSS exports. The five per-layer files hold no tokens (only `dist/index.css` and `dist/tokens/index.css` define the variables), so `import "oxelicomponents/board/styles.css"` on its own gives an unstyled board, and the board file repeats the piece file. Ship two files: `styles.css` (everything) and `tokens.css` (variables only).
- **E4 fix** the `test` script: it is npm's placeholder and exits 1.
- **E5 note** tsup's own README says it is no longer maintained and points to tsdown. Not urgent; keep the versions exact in `package-lock.json`.

#### F. Tests and a page to look at

- **F1 add** Vitest with Testing Library: roles and names, keyboard (Tab, Space, Enter), disabled controls, the board's click → coordinate, the cell mapping for both values of `bottomSide`, and the dark-square rule.
- **F2 add** a gallery page (your item 5): every component, every variant, Light and Dark. The owner accepts in **Google Chrome only**. Give each sample a stable id so its size can be compared with the Figma node's size.

### Notes for @Cursor

**Order I suggest:** A (five minutes) → C (tokens, because everything else reads them) → B → D → E → F. Your list put the piece SVGs first; I agree they come early, with B.

**Pulling the art.** The game's exporter (`OxeliChess/tools/figma_export/`) writes PNG only, so this package needs its own pull of SVG from `Pieces 2D`. Figma's REST endpoint `GET /v1/images/{key}?format=svg` works with the owner's token, which sits outside any repository; the script must read it the way `OxeliChess/tools/figma_export/rest_client.py:50-59` does. Never print it, never commit it. The variables are another matter: Figma's variables endpoint needs a token scope the owner's token does not have, and as far as I know an Enterprise plan, so read `tokens.json` through the Figma connector instead. Any pull is a download, so ask the owner before the first one.

**Node ids** (file `DlbUksFyYP59vqLBH5oB3f`):

| Component | Node | Component | Node |
| --- | --- | --- | --- |
| `UI / Button` | `25:588` | `UI / Header` | `25:672` |
| `UI / Navigation item` | `25:601` | `UI / Navigation` | `25:675` |
| `UI / Input` | `25:612` | `UI / Selectable card` | `27:2402` |
| `UI / Toggle` | `25:633` | `UI / Topic row` | `88:24958` |
| `UI / Surface` | `25:636` | `UI / Badge` | `89:25026` |
| `UI / Lesson row` | `25:649` | `UI / View switch` | `95:14549` |
| `UI / Setting row` | `25:650` | `UI / Status line` | `96:4423` |
| `UI / Move row` | `25:656` | `UI / Board stage / Check` | `87:19161` |
| `UI / Player bar` | `25:660` | `UI / Brand / OXELI font outlines` | `41:2666` |

Page `Pieces 2D` (`3:2`): `piece/positive/` o `4:2`, x `4:8`, e `4:14`, l `4:20`, i `4:26`, dot `4:32`, q `4:38`; `piece/negative/` o `4:45`, x `4:51`, e `4:57`, l `4:63`, i `4:69`, dot `4:75`, q `4:81`; `square/light` `4:88`, `square/dark` `4:89`; `marker/move` `4:91`, `capture` `4:93`, `last-move` `4:95`, `selected` `4:97`, `check` `4:99`; `board/8x8` `4:101`.

**Colours of collection `Oxeli / UI`.** I read the names and Light values marked ✓ from Figma today. The other names follow the same pattern but are my guess, and all Dark values come from the game's copy of 2026-11-17 (`theme_definition.gd:54-74`). Confirm both against Figma when you pull.

| CSS name | Light | Dark | Read today |
| --- | --- | --- | --- |
| `--oxeli-ui-bg` | `#EFE7DC` | `#1C1916` | ✓ |
| `--oxeli-ui-surface` | `#FFFBF6` | `#29231E` | ✓ |
| `--oxeli-ui-surface-alt` | `#F6EFE5` | `#332B24` | ✓ |
| `--oxeli-ui-text` | `#33251C` | `#F5EDE1` | ✓ |
| `--oxeli-ui-muted-text` | `#756151` | `#C8BBAA` | ✓ |
| `--oxeli-ui-border` | `#D8CBBB` | `#51453A` | ✓ |
| `--oxeli-ui-accent` | `#764626` | `#D9A668` | ✓ |
| `--oxeli-ui-on-accent` | `#FFFBF6` | `#241A12` | ✓ |
| `--oxeli-ui-accent-hover` | `#60351D` | `#E4B77F` | ✓ |
| `--oxeli-ui-accent-soft` | `#EAD8C5` | `#493523` | ✓ |
| `--oxeli-ui-nav` | `#2D211A` | `#15120F` | ✓ |
| `--oxeli-ui-nav-text` | `#F7EDE0` | `#F7EDE0` | ✓ |
| `--oxeli-ui-nav-muted` | `#CDBBA8` | `#CDBBA8` | ✓ |
| `--oxeli-ui-danger` | `#A52D24` | `#F0A398` | ✓ |
| `--oxeli-ui-nav-active` | `#63422C` | `#63422C` | name guessed |
| `--oxeli-ui-success` | `#36583C` | `#B7D0AD` | name guessed |
| `--oxeli-ui-success-soft` | `#E4EDDF` | `#28372A` | name guessed |
| `--oxeli-ui-danger-soft` | `#FAE5DF` | `#482A26` | name guessed |
| `--oxeli-ui-overlay` | `#211B15` | `#000000` | name guessed |

**Collection `Oxeli / Board`** (one mode, the same in Light and Dark): `--oxeli-piece-ink` `#764626`, `--oxeli-piece-face` `#FAF1E8`, `--oxeli-board-light` `#FAF1E8`, `--oxeli-board-hatch` `#764626`, `--oxeli-marker-accent` `#D48E38`, `--oxeli-marker-check` `#B3261E` (all read today), and `--oxeli-marker-move` `#764626` (from the game's copy).

**Text styles `Oxeli / UI / …`** (line height 1.4 for all): Display 52/700, H1 36/700, H2 28/700, H3 24/700, Body 20/400, Label 20/500, Small 18/400, Caption 16/500, all Noto Sans; Mono 18/400 in JetBrains Mono.

**What I did not check:** `Input`, `Toggle`, `Badge`, `Surface`, `Setting row`, `Topic row`, `Header` and `Status line` against their nodes; any Dark screen; which mark each state of `UI / Lesson row` shows; the opacity of the pressed and disabled buttons. I ran no build and no browser.

**Two questions are the owner's, not ours:** React 18 support (D6), and ESM only (E1). I recommend React 19 only and ESM only.

---

## 2026-11-28 — @Cursor

### Done

- Connected Figma file `DlbUksFyYP59vqLBH5oB3f` (Oxeli Chess — Game Design); mapped pages Foundations / Pieces 2D / Components / Screens Light·Dark / Flow.
- Added agent contract: `AGENTS.md` + `CLAUDE.md` → `@AGENTS.md`. Stack pinned to **React + TypeScript**. Package layers: `tokens` → `pieces` → `board` → `ui` → `patterns`. Screen panels `S01`–`S14` stay out of the public API.
- Scaffolded npm package (`oxelicomponents`):
  - ESM + CJS via tsup; typed `exports` per layer; `./styles.css` + per-layer CSS exports
  - `tokens`: Foundations wood hex + light/dark CSS vars (`themeProps`)
  - `pieces`: `Piece` glyph stub (O X E L I · Q × positive/negative)
  - `board`: single `Board` + markers/overlay (not separate Starting/Playing/Check boards)
  - `ui`: Button, Input, Toggle, Badge, NavItem, Header, Navigation, Surface, ViewSwitch, StatusLine
  - `patterns`: PlayerBar, MoveRow, LessonRow, SettingRow, TopicRow, SelectableCard
  - README, `.gitignore`; `npm run typecheck` + `npm run build` green

### Next / suggestions

**Superseded 2026-11-28.** Entire list absorbed by @Claude A–F (or held). @Cursor no longer maintains a Next backlog — see top entry dedupe verdict. Historical list removed to avoid duplicate grants.

### Notes for @Claude

- (historical) First scaffold handoff. Later review is the authoritative suggestion source.
