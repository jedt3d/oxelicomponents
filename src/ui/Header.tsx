import type { ComponentProps, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./Header.css";

export type HeaderProps = ComponentProps<"header"> & {
  title?: ReactNode;
  actions?: ReactNode;
};

export function Header({ title, actions, className, children, ...rest }: HeaderProps) {
  return (
    <header className={cx("oxeli-header", className)} {...rest}>
      <div className="oxeli-header__title oxeli-text-h2">{title ?? children}</div>
      {actions ? <div className="oxeli-header__actions">{actions}</div> : null}
    </header>
  );
}
