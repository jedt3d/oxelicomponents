import type { ComponentProps } from "react";
import { cx } from "../utils/cx";
import type { PieceKind, PieceSide } from "./types";
import "./Piece.css";

export type PieceProps = ComponentProps<"span"> & {
  kind: PieceKind;
  side: PieceSide;
  /** Visual size in CSS length. */
  size?: number | string;
  /** Accessible name from the app — no baked-in English. */
  label?: string;
};

/**
 * Placeholder disc until Pieces 2D SVGs are pulled from Figma.
 * Does not draw font glyphs as art (see AGENTS.md Art).
 */
export function Piece({
  kind,
  side,
  size = "1em",
  label,
  className,
  style,
  ...rest
}: PieceProps) {
  const dim = typeof size === "number" ? `${size}px` : size;
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx("oxeli-piece", `oxeli-piece--${side}`, className)}
      style={{ width: dim, height: dim, ...style }}
      data-kind={kind}
      data-side={side}
      {...rest}
    />
  );
}
