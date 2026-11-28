import tokens from "./tokens.json";

/** Board collection (theme-invariant). Source: tokens.json ← Figma. */
export const board = tokens.board;

/** UI theme colours. Source: tokens.json ← Figma / game theme copy. */
export const ui = tokens.ui;

export type BoardToken = keyof typeof board;
