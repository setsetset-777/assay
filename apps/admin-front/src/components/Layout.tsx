import type { PropsWithChildren } from "react";
import { Header } from "@/components/Header";

import "./Layout.scss";

export function Layout({ children }: PropsWithChildren) {
  return (
    <div className="layout">
      <Header />
      <main>{children}</main>
    </div>
  );
}
