import type { ComponentProps, ReactNode } from "react";
import { Piece, type PieceSide } from "../pieces";
import { cx } from "../utils/cx";
import "./Badge.css";

export type BadgeSide = PieceSide;

export type BadgeProps = ComponentProps<"span"> & {
  side?: BadgeSide;
  children?: ReactNode;
  pieceLabel?: string;
};

export function Badge({
  side = "positive",
  className,
  children,
  pieceLabel,
  ...rest
}: BadgeProps) {
  return (
    <span className={cx("oxeli-badge", "oxeli-text-caption", className)} {...rest}>
      <Piece kind="o" side={side} size={24} label={pieceLabel} />
      {children}
    </span>
  );
}
