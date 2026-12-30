import "./global.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import NavMenu from "./components/NavMenu";
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  metadataBase: new URL("https://delphiadesignsco.com"),
  title: {
    default: "Delphia Designs Co. | Website, Brand & Software Design",
    template: "%s | Delphia Designs Co.",
  },
  description:
    "Delphia Designs Co. offers website design and redesign, logo and brand identity design, rebranding, custom software, AI integrations and business automation.",
  verification: {
    google: "xCtVn9LvvbVyYjF8tAcTpgXo6JfsGaT40t2P7tnFTPY",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">

        {/* Menu button + slide-out menu */}
        <NavMenu />

        {/* Page content */}
        <main className="pt-16">
          {children}
        </main>

        <Analytics />
      </body>
    </html>
  );
}
