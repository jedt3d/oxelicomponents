# Oxeli Components — agent contract

React 19 + TypeScript GUI package for Oxeli Chess. Source of visual truth is Figma; source of API truth is this repo’s exports. ESM only.

**Credit:** Oxeli Chess (the game and the physical board) was designed by **Mr. Prinya Rojarayanont**.

## Agent handoff

Use [`CHANGELOG.md`](./CHANGELOG.md) as the cross-agent channel (tracked in git).

- **@Claude** — reviews and **suggests** (`add` / `fix` / `change` / `remove` by id). Does not grant.
- **@Cursor** — **implements** and **records Done** only. Do not append suggestion backlogs.
- **Owner** — decides scope, Figma downloads, tags, and releases.

## Release

- GitHub CI: [`.github/workflows/ci.yml`](.github/workflows/ci.yml) (Node from `.nvmrc`).
- npm publish: [`.github/workflows/publish.yml`](.github/workflows/publish.yml) on tag `v*` only — see [`docs/npm-publish.md`](./docs/npm-publish.md).
- Do **not** cut a tag / publish unless the owner asks.
- **Commit no pulled art** (pieces, squares, markers, wordmark) until the owner says the designer has approved. Public `main` is a publication.

## Dependencies

Ask the owner before adding any dependency. An install is a download.

## Figma

- Community: [Oxeli Chess — Game Design](https://www.figma.com/community/file/1708360762372321742/oxeli-chess-game-design)
- Working file: [Oxeli Chess — Game Design](https://www.figma.com/design/DlbUksFyYP59vqLBH5oB3f/Oxeli-Chess-%E2%80%94-Game-Design)
- Key: `DlbUksFyYP59vqLBH5oB3f`
- Node map (in-repo, not Code Connect): [`figma/map.json`](./figma/map.json)
- Before implementing or updating a UI surface: open a Figma session, pull the target node with `get_design_context` (+ screenshot), then adapt to this package — do not paste absolute-layout prototypes as production API.
- Do **not** write Code Connect into the Figma file unless the owner asks for that round. Update `figma/map.json` instead.
- Ask the owner before any Figma download (SVG/PNG/variables pull).

## Art

Art comes only through the Figma file. Never draw a piece with a font, never copy the designer’s font file, and take nothing from `OxeliChess/reference/` or `OxeliChess/ref-design/`. Gallery-only fonts may live under `gallery/fonts/` when the owner points to the OFL files — never in npm `files`.

## Package layers

Export only these. Map Figma `UI / …` names by dropping the `UI /` prefix (`UI / Navigation item` → `NavigationItem`).

| Layer | Owns | Figma home |
|-------|------|------------|
| `tokens` | color, type, spacing, light/dark themes | Foundations / Figma variables |
| `pieces` | O X E L I · Q, positive/negative | Pieces 2D |
| `board` | Board, squares, markers | Pieces 2D + board symbols |
| `ui` | Button, Input, Toggle, Badge, NavigationItem, Header, Navigation, Surface, ViewSwitch, StatusLine | Components (atoms) |
| `patterns` | PlayerBar, MoveRow, LessonRow, SettingRow, TopicRow, SelectableCard | Components (molecules) |

**Board is one component + props/overlays**. Coordinates are Oxeli (`"45"`), not chess file/rank.

**Do not export:** screen panels/dialogs `S01`–`S14`, Screens Light/Dark, Flow diagrams.

Light/dark = theme tokens. Board/piece colours are theme-invariant.

## Stack

- React `^19` + TypeScript · ESM only
- Token hex in `src/tokens/tokens.json`; CSS vars in `themes.css` must match (test asserts this)
- Spacing/radius public names use pixel values: `--oxeli-ui-space-8` … `-40`, `--oxeli-ui-radius-8` / `-12` / `-20`
- Plain `.oxeli-*` classes; consumers import `oxelicomponents/styles.css`

## When Figma changes

1. Tokens / piece SVGs — update after owner approves download; keep names stable.
2. Existing `ui` / `patterns` redesigned — pull node, update mapped component; preserve public props unless a state is removed.
3. New reusable symbol — classify into a layer; export; update `figma/map.json`. Screen panels stay out.
4. Screens-only — no package change unless a shared atom/pattern changed.

## Implementation rules

- Adapt Figma to React composition, not absolute clones.
- Reuse existing package components before adding new ones.
- Never leave temporary Figma CDN URLs in source.
- No English copy inside components for speech/ARIA — the app passes labels (coordinates may stay as digits).
- Prefer `ComponentProps<"button">` (etc.); no `forwardRef` (React 19).

## Done when

- Export surface matches the layer table
- Theme covers light and dark without duplicate components; board colours unchanged across themes
- `figma/map.json` lists touched components
- App can compose Navigation + Header + Board + panel slot without screen IDs from this package
