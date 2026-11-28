import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./Navigation.css";

export type NavigationProps = ComponentProps<"nav"> & {
  brand?: ReactNode;
  /** Bottom-pinned items (Settings, About, Quit). */
  footer?: ReactNode;
  /** Small caption under the footer group. */
  caption?: ReactNode;
};

export function Navigation({
  brand,
  footer,
  caption,
  className,
  children,
  ...rest
}: NavigationProps) {
  return (
    <nav className={cx("oxeli-navigation", className)} {...rest}>
      {brand ? <div className="oxeli-navigation__brand oxeli-text-h3">{brand}</div> : null}
      <div className="oxeli-navigation__items">{children}</div>
      {(footer || caption) && (
        <div className="oxeli-navigation__bottom">
          {footer ? <div className="oxeli-navigation__footer">{footer}</div> : null}
          {caption ? (
            <div className="oxeli-navigation__caption oxeli-text-caption">{caption}</div>
          ) : null}
        </div>
      )}
    </nav>
  );
}
