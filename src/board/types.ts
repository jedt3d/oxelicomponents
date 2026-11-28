import type { PieceKind, PieceSide } from "../pieces";

export type Column = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type Row = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** Oxeli coordinate: column then row as two digits, e.g. `"45"`. */
export type Coordinate = `${Column}${Row}`;

export type SquareTone = "light" | "dark";

export type BoardPiece = {
  coordinate: Coordinate;
  kind: PieceKind;
  side: PieceSide;
};

export type LastMove = {
  from: Coordinate;
  to: Coordinate;
};

export function parseCoordinate(coordinate: Coordinate): { column: Column; row: Row } {
  const column = Number(coordinate[0]) as Column;
  const row = Number(coordinate[1]) as Row;
  return { column, row };
}

export function toCoordinate(column: Column, row: Row): Coordinate {
  return `${column}${row}` as Coordinate;
}

/** R-02: dark when column + row is even (square 11 is dark). */
export function isDarkSquare(column: Column, row: Row): boolean {
  return (column + row) % 2 === 0;
}

/**
 * Cell (x left→right, y top→bottom, 0..7) for a coordinate with `bottomSide` at bottom.
 * Mirrors OxeliChess `BoardViewState.cell_of`.
 */
export function cellOf(
  coordinate: Coordinate,
  bottomSide: PieceSide,
): { x: number; y: number } {
  const { column, row } = parseCoordinate(coordinate);
  const c = column - 1;
  const r = row - 1;
  if (bottomSide === "negative") {
    return { x: 7 - c, y: r };
  }
  return { x: c, y: 7 - r };
}

/** Inverse of `cellOf`. */
export function coordinateAtCell(
  x: number,
  y: number,
  bottomSide: PieceSide,
): Coordinate {
  if (bottomSide === "negative") {
    return toCoordinate((8 - x) as Column, (y + 1) as Row);
  }
  return toCoordinate((x + 1) as Column, (8 - y) as Row);
}
