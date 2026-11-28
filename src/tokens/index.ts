import "./themes.css";

export { board, ui, wood, type BoardToken } from "./colors";
export { default as tokens } from "./tokens.json";

export type OxeliTheme = "light" | "dark";

/** Apply theme on a subtree via `data-oxeli-theme`. */
export function themeProps(theme: OxeliTheme): { "data-oxeli-theme": OxeliTheme } {
  return { "data-oxeli-theme": theme };
}
