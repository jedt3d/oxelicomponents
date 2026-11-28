# oxelicomponents

React 19 + TypeScript GUI components for **Oxeli Chess**.

Oxeli Chess — the game and the physical board — was designed by **Mr. Prinya Rojarayanont**.

```bash
npm install oxelicomponents
```

```ts
import "oxelicomponents/styles.css";
import { Board, Button, Navigation, themeProps } from "oxelicomponents";
```

**Pieces are placeholders** — blank discs until Figma SVGs ship; a board cannot yet show which piece is which. Fonts (Noto Sans / Noto Sans Thai / JetBrains Mono) are **not** bundled; load them in the app.

Visual source:

- Figma Community: [Oxeli Chess — Game Design](https://www.figma.com/community/file/1708360762372321742/oxeli-chess-game-design)
- Working file: [Oxeli Chess — Game Design](https://www.figma.com/design/DlbUksFyYP59vqLBH5oB3f/Oxeli-Chess-%E2%80%94-Game-Design) · node map [`figma/map.json`](./figma/map.json)

Code is MIT. Piece outlines and the Oxeli name belong with the game’s designer — confirm art licensing before treating a release as final product art.

## Local development

```bash
npm install
npm run build
npm run typecheck
npm run exports:smoke
npm run test
npm run gallery
```

CI: [`.github/workflows/ci.yml`](.github/workflows/ci.yml) · Publish: [`docs/npm-publish.md`](docs/npm-publish.md) · Agent handoff: [`CHANGELOG.md`](./CHANGELOG.md)

Board coordinates are Oxeli (`"45"` = column 4, row 5), not chess `e4`. React 19 + ESM.

## Layers

| Import | Contents |
|--------|----------|
| `oxelicomponents` / `./tokens` | Theme CSS vars, `themeProps` |
| `./pieces` | `Piece` stub discs |
| `./board` | `Board` + markers + `bottomSide` |
| `./ui` | Button, Input, Toggle, Badge, NavigationItem, Navigation, Header, … |
| `./patterns` | PlayerBar, MoveRow, LessonRow, SettingRow, TopicRow, SelectableCard |

CSS: `styles.css` (everything) or `tokens.css` (variables only). Screen panels `S01`–`S14` are not exported.

## Breaking changes in 0.0.2

Spacing/radius CSS variables renamed to pixel names: `--oxeli-ui-space-8` … `-40`, `--oxeli-ui-radius-8` / `-12` / `-20` (was `-space-2…7` and `-radius-1…3`).
