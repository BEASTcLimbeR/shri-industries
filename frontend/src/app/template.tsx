import type { ReactNode } from "react";
import { SiteNavbar } from "@/components/site-navbar";
import "./site-theme.css";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNavbar />
      {children}
    </>
  );
}
