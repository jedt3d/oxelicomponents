import type { ComponentProps, ReactNode } from "react";
import { Piece, type PieceSide } from "../pieces";
import { cx } from "../utils/cx";
import "./patterns.css";

export type PlayerBarProps = ComponentProps<"div"> & {
  side: PieceSide;
  name: ReactNode;
  meta?: ReactNode;
  trailing?: ReactNode;
  pieceLabel?: string;
};

export function PlayerBar({
  side,
  name,
  meta,
  trailing,
  pieceLabel,
  className,
  ...rest
}: PlayerBarProps) {
  return (
    <div className={cx("oxeli-player-bar", className)} {...rest}>
      <Piece kind="o" side={side} size={48} label={pieceLabel} />
      <div className="oxeli-player-bar__name oxeli-text-h3">{name}</div>
      {meta ? <div className="oxeli-player-bar__meta oxeli-text-small">{meta}</div> : null}
      {trailing ? <div className="oxeli-player-bar__trailing">{trailing}</div> : null}
    </div>
  );
}
