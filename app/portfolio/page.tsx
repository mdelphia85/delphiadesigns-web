import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BrandComparison from "../components/BrandComparison";

export const metadata: Metadata = {
  title: "Portfolio & Brand Redesign",
  description: "Explore Delphia Designs Co. projects, including the Perfect Storm Automotive logo before-and-after redesign and DelphiaFit.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <section className="min-h-screen px-6 pt-20 pb-12 flex flex-col items-center">

      <h1 className="text-4xl font-bold mb-10">Portfolio</h1>

      <div className="w-full max-w-5xl">

        {/* Perfect Storm Automotive — approved logo modernization */}
        <article id="perfect-storm-automotive" className="scroll-mt-24 bg-black/40 rounded-xl p-6 mb-8 border border-white/10">
          <p className="text-blue-300 text-sm font-semibold mb-2">Brand Identity &amp; Logo Modernization</p>
          <h2 className="text-2xl font-semibold mb-6">Perfect Storm Automotive, LLC</h2>

          <BrandComparison />

          <div className="mt-7 grid gap-6 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h3 className="mb-3 text-lg font-semibold text-white">A familiar identity, reimagined</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                We modernized the existing Perfect Storm Automotive identity while preserving its signature
                winged spark plug, halo and crossed automotive tools. Bold chrome lettering, a black
                background and rich red accents give the original emblem a cohesive, contemporary look.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                The distinctive candy-red paint rain flows from the spray guns, bringing the
                Perfect Storm name to life. The business owner selected the final design and approved it for
                public showcase.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Need automotive services? Call{" "}
                <a href="tel:+12166326101" className="text-blue-300 underline underline-offset-4">
                  216-632-6101
                </a>.
              </p>
            </div>
            <div className="self-start rounded-xl border border-blue-300/20 bg-slate-950/60 p-5">
              <h3 className="mb-2 text-lg font-semibold text-white">Give your brand a new look</h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-300">
                Modernize your logo or refresh your brand identity while preserving the details that make your business recognizable.
              </p>
              <Link href="/contact" className="primary-cta">
                Request a brand redesign
              </Link>
            </div>
          </div>
        </article>

        {/* DelphiaFit */}
        <div id="delphiafit" className="bg-black/40 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">DelphiaFit</h2>

          <Image
            src="/delphiafit-current.webp"
            alt="DelphiaFit blue-and-chrome Spartan branding"
            width={1199}
            height={1312}
            sizes="(max-width: 640px) 85vw, 560px"
            className="w-full max-w-[560px] h-auto rounded-lg mb-4 mx-auto"
          />

          <p className="text-blue-300 text-lg mb-4">
            Website: <a href="https://delphiafit.com" target="_blank" rel="noopener noreferrer">
              delphiafit.com
            </a>
          </p>

          <p className="text-gray-300 leading-relaxed mb-4">
            DelphiaFit is a streamlined fitness tracking platform built to
            simplify progress monitoring and workout planning. It was created
            to provide a clean, efficient alternative to bloated fitness apps,
            focusing on usability, speed, and clarity.
          </p>

          <p className="text-gray-300 leading-relaxed">
            DelphiaFit brings workout tracking, nutrition tools, progress
            monitoring, and coaching features together on a single web platform.
            The website is available now, with an Android app being prepared
            for release. The product is designed to reduce the need to move
            between separate fitness-tracking tools.
          </p>
        </div>

      </div>
    </section>
  );
}
