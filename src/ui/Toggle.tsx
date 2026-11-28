import type { ComponentProps } from "react";
import { cx } from "../utils/cx";
import "./Toggle.css";

export type ToggleProps = Omit<ComponentProps<"button">, "onChange"> & {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export function Toggle({
  checked,
  onCheckedChange,
  className,
  disabled,
  onClick,
  ...rest
}: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={cx("oxeli-toggle", checked && "oxeli-toggle--on", className)}
      {...rest}
      onClick={(event) => {
        onCheckedChange?.(!checked);
        onClick?.(event);
      }}
    >
      <span className="oxeli-toggle__thumb" />
    </button>
  );
}
