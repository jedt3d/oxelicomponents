import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./patterns.css";

export type TopicRowProps = ComponentProps<"button"> & {
  title: ReactNode;
  summary?: ReactNode;
};

export function TopicRow({
  title,
  summary,
  className,
  type = "button",
  ...rest
}: TopicRowProps) {
  return (
    <button type={type} className={cx("oxeli-topic-row", className)} {...rest}>
      <strong className="oxeli-text-h3">{title}</strong>
      {summary ? (
        <span className="oxeli-topic-row__summary oxeli-text-small">{summary}</span>
      ) : null}
    </button>
  );
}
