import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Board,
  Button,
  Input,
  LessonRow,
  MoveRow,
  Navigation,
  NavigationItem,
  PlayerBar,
  SelectableCard,
  SettingRow,
  themeProps,
  Toggle,
  ViewSwitch,
  type OxeliTheme,
} from "../src";
import "../src/tokens/themes.css";
import "../src/ui/Button.css";
import "../src/ui/Input.css";
import "../src/ui/Navigation.css";
import "../src/ui/NavigationItem.css";
import "../src/ui/Toggle.css";
import "../src/ui/ViewSwitch.css";
import "../src/board/Board.css";
import "../src/pieces/Piece.css";
import "../src/patterns/patterns.css";

function App() {
  const [theme, setTheme] = useState<OxeliTheme>("light");
  const [view, setView] = useState<"2d" | "3d">("2d");
  const [hints, setHints] = useState(true);
  const [card, setCard] = useState("two");

  return (
    <div {...themeProps(theme)} style={{ minHeight: "100vh", background: "var(--oxeli-ui-bg)" }}>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Navigation
          id="gallery-nav"
          brand="OXELI"
          footer={
            <>
              <NavigationItem>Settings</NavigationItem>
              <NavigationItem>About</NavigationItem>
            </>
          }
          caption="local gallery"
        >
          <NavigationItem selected>Play</NavigationItem>
          <NavigationItem>Learn</NavigationItem>
        </Navigation>

        <main style={{ flex: 1, padding: 24, display: "grid", gap: 24 }}>
          <section id="gallery-theme">
            <Button kind="secondary" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              Theme: {theme}
            </Button>
          </section>

          <section id="gallery-buttons" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button kind="primary">Primary</Button>
            <Button kind="secondary">Secondary</Button>
            <Button kind="ghost">Ghost</Button>
            <Button kind="danger">Danger</Button>
            <Button kind="primary" disabled>
              Disabled
            </Button>
          </section>

          <section id="gallery-view-switch">
            <ViewSwitch
              value={view}
              onValueChange={setView}
              label2d="2D"
              label3d="3D"
              label="view"
            />
          </section>

          <section id="gallery-input" style={{ maxWidth: 480 }}>
            <Input label="Player name" defaultValue="" />
          </section>

          <section id="gallery-settings" style={{ maxWidth: 480 }}>
            <SettingRow
              label="Move hints"
              description="Show legal targets when a piece is selected"
              control={<Toggle checked={hints} onCheckedChange={setHints} />}
            />
          </section>

          <section id="gallery-cards" style={{ display: "grid", gap: 12, maxWidth: 480 }}>
            <div role="radiogroup" aria-label="mode">
              <SelectableCard
                selected={card === "two"}
                title="Two Players"
                description="Local"
                onClick={() => setCard("two")}
              />
              <SelectableCard
                selected={card === "ai"}
                title="Versus AI"
                description="Computer"
                onClick={() => setCard("ai")}
              />
            </div>
          </section>

          <section id="gallery-lessons" style={{ maxWidth: 480, display: "grid", gap: 8 }}>
            <LessonRow state="completed" label="1 · The board" leading="✓" />
            <LessonRow state="current" label="2 · The E" leading="→" />
            <LessonRow state="locked" label="3 · Check" trailing="Locked" />
          </section>

          <section id="gallery-moves" style={{ maxWidth: 320 }}>
            <MoveRow number="1." positive="44" negative="55" />
          </section>

          <section id="gallery-players" style={{ maxWidth: 400, display: "grid", gap: 8 }}>
            <PlayerBar side="negative" name="Negative" meta="thinking" />
            <PlayerBar side="positive" name="Positive" meta="to move" />
          </section>

          <section id="gallery-board" style={{ maxWidth: 520 }}>
            <Board
              label="board"
              selected="45"
              lastMove={{ from: "44", to: "45" }}
              moveTargets={["46", "47"]}
              captureTargets={["55"]}
              checkSquare="11"
              pieces={[
                { coordinate: "11", kind: "o", side: "positive" },
                { coordinate: "45", kind: "e", side: "positive" },
                { coordinate: "55", kind: "x", side: "negative" },
              ]}
            />
          </section>
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
