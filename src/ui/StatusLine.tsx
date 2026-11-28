import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./StatusLine.css";

export type StatusLineProps = ComponentProps<"div"> & {
  /** Side-to-move badge (or any leading chip). */
  badge?: ReactNode;
};

export function StatusLine({ badge, className, children, ...rest }: StatusLineProps) {
  return (
    <div
      className={cx("oxeli-status-line", className)}
      role="status"
      {...rest}
    >
      {badge}
      {children != null ? (
        <div className="oxeli-status-line__message oxeli-text-small">{children}</div>
      ) : null}
    </div>
  );
}
