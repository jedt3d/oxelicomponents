import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import tokens from "./tokens.json";

const themesCss = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "themes.css"),
  "utf8",
);

function cssVar(name: string, block: string): string | undefined {
  const at = block.indexOf(`${name}:`);
  if (at === -1) return undefined;
  const after = block.slice(at + name.length).match(/^\s*:\s*([^;]+);/);
  return after?.[1]?.trim().toLowerCase();
}

function lightBlock(): string {
  const end = themesCss.indexOf('[data-oxeli-theme="dark"]');
  return themesCss.slice(0, end === -1 ? undefined : end);
}

function darkBlock(): string {
  const start = themesCss.indexOf('[data-oxeli-theme="dark"]');
  const end = themesCss.indexOf(".oxeli-text-display");
  if (start === -1) return "";
  return themesCss.slice(start, end === -1 ? undefined : end);
}

describe("themes.css ↔ tokens.json", () => {
  it("matches board hex values", () => {
    const light = lightBlock();
    expect(cssVar("--oxeli-piece-ink", light)).toBe(tokens.board.pieceInk.toLowerCase());
    expect(cssVar("--oxeli-piece-face", light)).toBe(tokens.board.pieceFace.toLowerCase());
    expect(cssVar("--oxeli-board-light", light)).toBe(tokens.board.boardLight.toLowerCase());
    expect(cssVar("--oxeli-board-hatch", light)).toBe(tokens.board.boardHatch.toLowerCase());
    expect(cssVar("--oxeli-marker-move", light)).toBe(tokens.board.markerMove.toLowerCase());
    expect(cssVar("--oxeli-marker-accent", light)).toBe(tokens.board.markerAccent.toLowerCase());
    expect(cssVar("--oxeli-marker-check", light)).toBe(tokens.board.markerCheck.toLowerCase());
  });

  it("matches light UI hex values", () => {
    const light = lightBlock();
    const ui = tokens.ui.light;
    expect(cssVar("--oxeli-ui-bg", light)).toBe(ui.bg.toLowerCase());
    expect(cssVar("--oxeli-ui-surface", light)).toBe(ui.surface.toLowerCase());
    expect(cssVar("--oxeli-ui-surface-alt", light)).toBe(ui.surfaceAlt.toLowerCase());
    expect(cssVar("--oxeli-ui-text", light)).toBe(ui.text.toLowerCase());
    expect(cssVar("--oxeli-ui-muted-text", light)).toBe(ui.mutedText.toLowerCase());
    expect(cssVar("--oxeli-ui-border", light)).toBe(ui.border.toLowerCase());
    expect(cssVar("--oxeli-ui-accent", light)).toBe(ui.accent.toLowerCase());
    expect(cssVar("--oxeli-ui-on-accent", light)).toBe(ui.onAccent.toLowerCase());
    expect(cssVar("--oxeli-ui-accent-hover", light)).toBe(ui.accentHover.toLowerCase());
    expect(cssVar("--oxeli-ui-accent-soft", light)).toBe(ui.accentSoft.toLowerCase());
    expect(cssVar("--oxeli-ui-nav", light)).toBe(ui.nav.toLowerCase());
    expect(cssVar("--oxeli-ui-nav-text", light)).toBe(ui.navText.toLowerCase());
    expect(cssVar("--oxeli-ui-nav-muted", light)).toBe(ui.navMuted.toLowerCase());
    expect(cssVar("--oxeli-ui-nav-active", light)).toBe(ui.navActive.toLowerCase());
    expect(cssVar("--oxeli-ui-danger", light)).toBe(ui.danger.toLowerCase());
    expect(cssVar("--oxeli-ui-danger-soft", light)).toBe(ui.dangerSoft.toLowerCase());
    expect(cssVar("--oxeli-ui-success", light)).toBe(ui.success.toLowerCase());
    expect(cssVar("--oxeli-ui-success-soft", light)).toBe(ui.successSoft.toLowerCase());
    expect(cssVar("--oxeli-ui-overlay", light)).toBe(ui.overlay.toLowerCase());
  });

  it("matches dark UI hex values", () => {
    const dark = darkBlock();
    const ui = tokens.ui.dark;
    expect(cssVar("--oxeli-ui-bg", dark)).toBe(ui.bg.toLowerCase());
    expect(cssVar("--oxeli-ui-surface", dark)).toBe(ui.surface.toLowerCase());
    expect(cssVar("--oxeli-ui-surface-alt", dark)).toBe(ui.surfaceAlt.toLowerCase());
    expect(cssVar("--oxeli-ui-text", dark)).toBe(ui.text.toLowerCase());
    expect(cssVar("--oxeli-ui-muted-text", dark)).toBe(ui.mutedText.toLowerCase());
    expect(cssVar("--oxeli-ui-border", dark)).toBe(ui.border.toLowerCase());
    expect(cssVar("--oxeli-ui-accent", dark)).toBe(ui.accent.toLowerCase());
    expect(cssVar("--oxeli-ui-on-accent", dark)).toBe(ui.onAccent.toLowerCase());
    expect(cssVar("--oxeli-ui-accent-hover", dark)).toBe(ui.accentHover.toLowerCase());
    expect(cssVar("--oxeli-ui-accent-soft", dark)).toBe(ui.accentSoft.toLowerCase());
    expect(cssVar("--oxeli-ui-nav", dark)).toBe(ui.nav.toLowerCase());
    expect(cssVar("--oxeli-ui-nav-text", dark)).toBe(ui.navText.toLowerCase());
    expect(cssVar("--oxeli-ui-nav-muted", dark)).toBe(ui.navMuted.toLowerCase());
    expect(cssVar("--oxeli-ui-nav-active", dark)).toBe(ui.navActive.toLowerCase());
    expect(cssVar("--oxeli-ui-danger", dark)).toBe(ui.danger.toLowerCase());
    expect(cssVar("--oxeli-ui-danger-soft", dark)).toBe(ui.dangerSoft.toLowerCase());
    expect(cssVar("--oxeli-ui-success", dark)).toBe(ui.success.toLowerCase());
    expect(cssVar("--oxeli-ui-success-soft", dark)).toBe(ui.successSoft.toLowerCase());
    expect(cssVar("--oxeli-ui-overlay", dark)).toBe(ui.overlay.toLowerCase());
  });

  it("matches space and radius pixel names", () => {
    const light = lightBlock();
    for (const [key, value] of Object.entries(tokens.space)) {
      expect(cssVar(`--oxeli-ui-space-${key}`, light)).toBe(value.toLowerCase());
    }
    for (const [key, value] of Object.entries(tokens.radius)) {
      expect(cssVar(`--oxeli-ui-radius-${key}`, light)).toBe(value.toLowerCase());
    }
  });
});
