# oxelicomponents

React 19 + TypeScript GUI package for **Oxeli Chess**.

**Not released.** Local / private use only until the inventor approves. Do not `npm publish`. `"private": true`. npm publish is on hold; GitHub Actions CI (typecheck / build / test) is prepared in [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

Visual source: [Oxeli Chess — Game Design (Figma)](https://www.figma.com/design/DlbUksFyYP59vqLBH5oB3f/Oxeli-Chess-%E2%80%94-Game-Design).  
Agent contract: [`AGENTS.md`](./AGENTS.md).  
Figma node map: [`figma/map.json`](./figma/map.json).  
Agent handoff log: [`CHANGELOG.md`](./CHANGELOG.md) — **@Claude** suggests/grants; **@Cursor** records Done.

Code is marked MIT in `package.json`. The piece outlines and the Oxeli name are the inventor’s; art licensing is decided with the inventor before any release.

## Use locally

```bash
npm install
npm run build
npm run typecheck
npm run exports:smoke   # after build — package exports resolve
npm run test
npm run gallery          # Chrome — component gallery
```

CI (`.github/workflows/ci.yml`) runs typecheck → build → exports smoke → test.  
Require that check on `main`: see [`docs/github-branch-protection.md`](docs/github-branch-protection.md).

From an app (path / workspace link), React 19 + ESM required:

```ts
import "oxelicomponents/styles.css";
import { Board, Button, Navigation, themeProps } from "oxelicomponents";
```

Board coordinates are Oxeli (`"45"` = column 4, row 5), not chess `e4`.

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
