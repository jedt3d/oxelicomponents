import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./Header.css";

export type HeaderProps = ComponentProps<"header"> & {
  title?: ReactNode;
  /** Caption naming the current view (muted Caption at the right). */
  caption?: ReactNode;
  actions?: ReactNode;
};

export function Header({
  title,
  caption,
  actions,
  className,
  children,
  ...rest
}: HeaderProps) {
  return (
    <header className={cx("oxeli-header", className)} {...rest}>
      <div className="oxeli-header__title oxeli-text-h3">{title ?? children}</div>
      <div className="oxeli-header__end">
        {caption != null ? (
          <div className="oxeli-header__caption oxeli-text-caption">{caption}</div>
        ) : null}
        {actions ? <div className="oxeli-header__actions">{actions}</div> : null}
      </div>
    </header>
  );
}
