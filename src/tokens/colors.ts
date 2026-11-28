import tokens from "./tokens.json";

/** Board collection (theme-invariant). Source: tokens.json ← Figma. */
export const board = tokens.board;

/** UI theme colours. Source: tokens.json ← Figma / game theme copy. */
export const ui = tokens.ui;

/** @deprecated Use `board` — kept briefly for older imports. */
export const wood = {
  pieceInk: board.pieceInk,
  pieceFace: board.pieceFace,
  boardLight: board.boardLight,
  boardHatch: board.boardHatch,
  markerMove: board.markerMove,
  markerAccent: board.markerAccent,
  markerCheck: board.markerCheck,
} as const;

export type BoardToken = keyof typeof board;
