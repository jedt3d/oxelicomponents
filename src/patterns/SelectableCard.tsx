import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./patterns.css";

export type SelectableCardProps = ComponentProps<"button"> & {
  selected?: boolean;
  title: ReactNode;
  description?: ReactNode;
};

export function SelectableCard({
  selected = false,
  title,
  description,
  className,
  type = "button",
  role = "radio",
  ...rest
}: SelectableCardProps) {
  return (
    <button
      type={type}
      role={role}
      aria-checked={selected}
      className={cx(
        "oxeli-selectable-card",
        selected && "oxeli-selectable-card--selected",
        className,
      )}
      {...rest}
    >
      <strong className="oxeli-text-h3">{title}</strong>
      {description ? (
        <span className="oxeli-selectable-card__description oxeli-text-small">
          {description}
        </span>
      ) : null}
    </button>
  );
}
