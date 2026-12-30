import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Web Design, Rebranding & Software Services",
  description: "Website design and redesign, logo and brand identity design, custom software, mobile apps, AI integrations, APIs and business automation.",
  alternates: { canonical: "/services" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
