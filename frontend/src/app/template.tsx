import type { ReactNode } from "react";
import { SiteNavbar } from "@/components/site-navbar";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNavbar />
      {children}
    </>
  );
}
