import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import { Button } from "./Button";
import "./ViewSwitch.css";

export type BoardView = "2d" | "3d";

export type ViewSwitchProps = Omit<ComponentProps<"div">, "onChange"> & {
  value: BoardView;
  onValueChange?: (value: BoardView) => void;
  label2d: ReactNode;
  label3d: ReactNode;
  /** Group accessible name from the app. */
  label?: string;
};

export function ViewSwitch({
  value,
  onValueChange,
  label2d,
  label3d,
  label,
  className,
  ...rest
}: ViewSwitchProps) {
  return (
    <div
      className={cx("oxeli-view-switch", className)}
      role="group"
      aria-label={label}
      {...rest}
    >
      <Button
        kind={value === "2d" ? "primary" : "secondary"}
        aria-pressed={value === "2d"}
        onClick={() => onValueChange?.("2d")}
      >
        {label2d}
      </Button>
      <Button
        kind={value === "3d" ? "primary" : "secondary"}
        aria-pressed={value === "3d"}
        onClick={() => onValueChange?.("3d")}
      >
        {label3d}
      </Button>
    </div>
  );
}
