import type { ComponentProps } from "react";
import { cx } from "../utils/cx";
import "./Surface.css";

export type SurfaceProps = ComponentProps<"div">;

export function Surface({ className, ...rest }: SurfaceProps) {
  return <div className={cx("oxeli-surface", className)} {...rest} />;
}
