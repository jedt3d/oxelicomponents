import type { ComponentProps } from "react";
import { cx } from "../utils/cx";
import "./Badge.css";

export type BadgeSide = "positive" | "negative";

export type BadgeProps = ComponentProps<"span"> & {
  side?: BadgeSide;
};

export function Badge({ side = "positive", className, ...rest }: BadgeProps) {
  return (
    <span
      className={cx("oxeli-badge", `oxeli-badge--${side}`, "oxeli-text-caption", className)}
      {...rest}
    />
  );
}
