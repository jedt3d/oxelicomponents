import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./patterns.css";

export type MoveRowProps = ComponentProps<"div"> & {
  number: ReactNode;
  positive?: ReactNode;
  negative?: ReactNode;
};

export function MoveRow({
  number,
  positive,
  negative,
  className,
  ...rest
}: MoveRowProps) {
  return (
    <div className={cx("oxeli-move-row", className)} {...rest}>
      <span className="oxeli-move-row__number">{number}.</span>
      <span className="oxeli-move-row__side">{positive ?? ""}</span>
      <span className="oxeli-move-row__side">{negative ?? ""}</span>
    </div>
  );
}
