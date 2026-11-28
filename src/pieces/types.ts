export const PIECE_KINDS = ["o", "x", "e", "l", "i", "dot", "q"] as const;
export type PieceKind = (typeof PIECE_KINDS)[number];

export type PieceSide = "positive" | "negative";
