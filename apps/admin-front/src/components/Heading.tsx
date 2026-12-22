import "./Heading.scss";
import type { PropsWithChildren } from "react";
import clsx from "clsx";

interface Props extends PropsWithChildren {
  as?: "h1" | "h2" | "h3" | "h4";
}

export function Heading({ as = "h1", children }: Props) {
  const Component = as;

  return (
    <Component className={clsx("heading", `heading--${as}`)}>
      {children}
    </Component>
  );
}
