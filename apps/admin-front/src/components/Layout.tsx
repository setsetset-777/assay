import "./Layout.scss";

import type { PropsWithChildren } from "react";
import { Header } from "@/components/Header";
import { Heading } from "@/components/Heading";

interface Props {
  heading?: string;
}

export function Layout({ heading, children }: Props & PropsWithChildren) {
  return (
    <div className="layout">
      <Header />
      {heading && <Heading>{heading}</Heading>}
      <main>{children}</main>
    </div>
  );
}
