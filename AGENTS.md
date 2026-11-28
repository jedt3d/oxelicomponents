# Oxeli Components — agent contract

React 19 + TypeScript GUI package for Oxeli Chess. Source of visual truth is Figma; source of API truth is this repo’s exports. ESM only.

## Agent handoff

Use [`CHANGELOG.md`](./CHANGELOG.md) as the only cross-agent channel.

- **@Claude** — owns review and **suggestions** (`add` / `fix` / `change` / `remove` by id). Grants or rejects any proposal before it becomes work.
- **@Cursor** — **implements** granted items and **records Done** only. Do not append new suggestion backlogs; if something looks missing, note it under “Notes for @Claude” for grant, not as a Next list.

## Release

- GitHub CI: [`.github/workflows/ci.yml`](.github/workflows/ci.yml) (Node from `.nvmrc` = 26).
- npm publish: [`.github/workflows/publish.yml`](.github/workflows/publish.yml) on tag `v*` — see [`docs/npm-publish.md`](./docs/npm-publish.md).
- Do **not** cut a tag / publish unless the owner asks. Art licensing with the inventor still applies to piece outlines and the Oxeli name even when the package is on npm.

## Figma

- File: [Oxeli Chess — Game Design](https://www.figma.com/design/DlbUksFyYP59vqLBH5oB3f/Oxeli-Chess-%E2%80%94-Game-Design)
- Key: `DlbUksFyYP59vqLBH5oB3f`
- Node map (in-repo, not Code Connect): [`figma/map.json`](./figma/map.json)
- Before implementing or updating a UI surface: open a Figma session, pull the target node with `get_design_context` (+ screenshot), then adapt to this package — do not paste absolute-layout prototypes as production API.
- Do **not** write Code Connect into the Figma file unless the owner asks for that round. Update `figma/map.json` instead.
- Ask the owner before any Figma download (SVG/PNG/variables pull).

## Art

Art comes only through the Figma file. Never draw a piece with a font, never copy the inventor’s font file, and take nothing from `OxeliChess/reference/` or `OxeliChess/ref-design/`.

## Package layers

Export only these. Map Figma `UI / …` names by dropping the `UI /` prefix in code (`UI / Navigation item` → `NavigationItem`).

| Layer | Owns | Figma home |
|-------|------|------------|
| `tokens` | color, type, spacing, light/dark themes | Foundations / Figma variables |
| `pieces` | O X E L I · Q, positive/negative | Pieces 2D |
| `board` | Board, squares, markers (move/capture/selected/check/last-move) | Pieces 2D + board symbols |
| `ui` | Button, Input, Toggle, Badge, NavigationItem, Header, Navigation, Surface, ViewSwitch, StatusLine | Components (atoms) |
| `patterns` | PlayerBar, MoveRow, LessonRow, SettingRow, TopicRow, SelectableCard | Components (molecules) |

**Board is one component + props/overlays**. Coordinates are Oxeli (`column`+`row` as `"45"`), not chess file/rank.

**Do not export as library API:** screen panels/dialogs `S01`–`S14`, full Screens Light/Dark frames, Flow diagrams.

Light/dark = theme tokens (`data-oxeli-theme`). Board/piece colours are theme-invariant (one Board collection mode).

## Stack

- React `^19` + TypeScript
- ESM only; typed public exports (`package.json` `exports`)
- Token hex only in `src/tokens/tokens.json`; CSS vars kept in sync in `themes.css`
- Plain `.oxeli-*` classes; consumers import `oxelicomponents/styles.css` (or `tokens.css`)

## When Figma changes

1. **Tokens / piece SVGs** — update `tokens.json` / piece assets from Foundations / Pieces 2D; keep names stable. Ask before download.
2. **Existing `ui` / `patterns` symbol redesigned** — pull that node, update the mapped component only; preserve the public prop API unless the design removes a state.
3. **New reusable symbol** — classify into a layer above; implement; export; update `figma/map.json`. Screen-specific panels/dialogs stay out.
4. **Screens-only change** — no package change unless a shared atom/pattern actually changed.

## Implementation rules

- Adapt Figma output to React composition (flex/grid), not absolute clones.
- Reuse existing package components before adding new ones.
- Download Figma assets into the repo; never leave temporary Figma CDN URLs in source.
- No English copy inside components for speech/ARIA — the app passes labels (coordinates may stay as digits).
- Export surface stays small: one entry per layer.
- Prefer `ComponentProps<"button">` (etc.); no `forwardRef` (React 19).

## Done when

- Export surface matches the layer table
- Theme covers light and dark without duplicate components; board colours unchanged across themes
- `figma/map.json` lists touched components
- App can compose a screen shell (Navigation + Header + Board + panel slot) without importing screen IDs from this package
