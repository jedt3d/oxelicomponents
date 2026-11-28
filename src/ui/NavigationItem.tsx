import type { ComponentProps } from "react";
import { cx } from "../utils/cx";
import "./NavigationItem.css";

export type NavigationItemProps = ComponentProps<"button"> & {
  selected?: boolean;
};

export function NavigationItem({
  selected,
  className,
  type = "button",
  ...rest
}: NavigationItemProps) {
  return (
    <button
      type={type}
      aria-current={selected ? "page" : undefined}
      className={cx(
        "oxeli-navigation-item",
        "oxeli-text-label",
        selected && "oxeli-navigation-item--selected",
        className,
      )}
      {...rest}
    />
  );
}
