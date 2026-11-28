import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./patterns.css";

export type SettingRowProps = ComponentProps<"div"> & {
  label: ReactNode;
  control?: ReactNode;
  htmlFor?: string;
};

export function SettingRow({
  label,
  control,
  htmlFor,
  className,
  ...rest
}: SettingRowProps) {
  return (
    <div className={cx("oxeli-setting-row", className)} {...rest}>
      {htmlFor ? (
        <label className="oxeli-text-body" htmlFor={htmlFor}>
          {label}
        </label>
      ) : (
        <div className="oxeli-text-body">{label}</div>
      )}
      {control}
    </div>
  );
}
