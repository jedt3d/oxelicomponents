import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";
import { cx } from "../utils/cx";
import "./Input.css";

export type InputProps = ComponentProps<"input"> & {
  /** Optional visible label. Without it, pass `aria-label` from the app. */
  label?: ReactNode;
};

export function Input({ label, className, id, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const input = <input id={inputId} className="oxeli-input oxeli-text-body" {...rest} />;

  if (label == null) {
    return <div className={cx("oxeli-input-field", className)}>{input}</div>;
  }

  return (
    <label className={cx("oxeli-input-field", className)} htmlFor={inputId}>
      <span className="oxeli-input-field__label oxeli-text-small">{label}</span>
      {input}
    </label>
  );
}
