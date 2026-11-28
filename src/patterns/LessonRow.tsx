import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./patterns.css";

export type LessonState = "completed" | "current" | "locked" | "not-started";

export type LessonRowProps = ComponentProps<"button"> & {
  state?: LessonState;
  label: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
};

export function LessonRow({
  state = "not-started",
  label,
  leading,
  trailing,
  className,
  disabled,
  type = "button",
  ...rest
}: LessonRowProps) {
  const locked = state === "locked";
  return (
    <button
      type={type}
      disabled={disabled ?? locked}
      className={cx(
        "oxeli-lesson-row",
        "oxeli-text-small",
        state === "current" && "oxeli-lesson-row--current",
        state === "completed" && "oxeli-lesson-row--completed",
        locked && "oxeli-lesson-row--locked",
        className,
      )}
      data-state={state}
      {...rest}
    >
      {leading != null ? (
        <span className="oxeli-lesson-row__leading oxeli-text-caption">{leading}</span>
      ) : null}
      <span className="oxeli-lesson-row__label">{label}</span>
      {trailing != null ? (
        <span className="oxeli-lesson-row__trailing oxeli-text-caption">{trailing}</span>
      ) : null}
    </button>
  );
}
