import type { ComponentProps } from "react";
import { cx } from "../utils/cx";
import "./StatusLine.css";

export type StatusLineProps = ComponentProps<"div">;

export function StatusLine({ className, ...rest }: StatusLineProps) {
  return (
    <div
      className={cx("oxeli-status-line", "oxeli-text-body", className)}
      role="status"
      {...rest}
    />
  );
}
