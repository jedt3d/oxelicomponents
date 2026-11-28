# oxelicomponents

React 19 + TypeScript GUI package for **Oxeli Chess**.

Visual source: [Oxeli Chess — Game Design (Figma)](https://www.figma.com/design/DlbUksFyYP59vqLBH5oB3f/Oxeli-Chess-%E2%80%94-Game-Design).  
Agent contract: [`AGENTS.md`](./AGENTS.md).  
Figma node map: [`figma/map.json`](./figma/map.json).  
Agent handoff log: [`CHANGELOG.md`](./CHANGELOG.md) — **@Claude** suggests/grants; **@Cursor** records Done.

Code is MIT. Piece outlines and the Oxeli name are the inventor’s — confirm art licensing before treating a public release as final product art.

## Install

Once published:

```bash
npm install oxelicomponents
```

Local / workspace:

```bash
npm install
npm run build
npm run typecheck
npm run exports:smoke
npm run test
npm run gallery
```

CI: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)  
Publish: [`.github/workflows/publish.yml`](.github/workflows/publish.yml) — see [`docs/npm-publish.md`](docs/npm-publish.md).  
Require CI on `main`: [`docs/github-branch-protection.md`](docs/github-branch-protection.md).

```ts
import "oxelicomponents/styles.css";
import { Board, Button, Navigation, themeProps } from "oxelicomponents";
```

Board coordinates are Oxeli (`"45"` = column 4, row 5), not chess `e4`. React 19 + ESM required.

## Layers

| Import | Contents |
|--------|----------|
| `oxelicomponents` / `./tokens` | `tokens.json` + theme CSS vars, `themeProps` |
| `./pieces` | `Piece` disc stub until Figma SVGs (no font glyphs as art) |
| `./board` | Single `Board` + markers + `bottomSide` |
| `./ui` | Button, Input, Toggle, Badge, NavigationItem, Navigation, Header, … |
| `./patterns` | PlayerBar, MoveRow, LessonRow, SettingRow, TopicRow, SelectableCard |

CSS: `styles.css` (everything) or `tokens.css` (variables only).

Screen panels (`S01`–`S14`) are **not** exported — compose them in the app.
