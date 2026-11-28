import type { ComponentProps } from "react";
import { cx } from "../utils/cx";
import "./Button.css";

export type ButtonKind = "primary" | "secondary" | "ghost" | "danger";

export type ButtonProps = ComponentProps<"button"> & {
  kind?: ButtonKind;
};

export function Button({
  kind = "primary",
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx("oxeli-button", `oxeli-button--${kind}`, "oxeli-text-label", className)}
      {...rest}
    />
  );
}
