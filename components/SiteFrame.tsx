"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function SiteFrame({ children, header, footer }: { children: ReactNode; header: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  const isVision = pathname === "/" || pathname === "/vision";
  return <>{!isVision && header}<div id="main-content">{children}</div>{!isVision && footer}</>;
}
