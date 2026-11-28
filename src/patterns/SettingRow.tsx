import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./patterns.css";

export type SettingRowProps = ComponentProps<"div"> & {
  label: ReactNode;
  description?: ReactNode;
  control?: ReactNode;
  htmlFor?: string;
};

export function SettingRow({
  label,
  description,
  control,
  htmlFor,
  className,
  ...rest
}: SettingRowProps) {
  return (
    <div className={cx("oxeli-setting-row", className)} {...rest}>
      <div className="oxeli-setting-row__copy">
        {htmlFor ? (
          <label className="oxeli-text-label" htmlFor={htmlFor}>
            {label}
          </label>
        ) : (
          <div className="oxeli-text-label">{label}</div>
        )}
        {description != null ? (
          <div className="oxeli-setting-row__description oxeli-text-caption">{description}</div>
        ) : null}
      </div>
      {control}
    </div>
  );
}
