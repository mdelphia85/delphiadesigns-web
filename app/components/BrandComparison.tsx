"use client";

import Image from "next/image";
import { useState } from "react";

const views = [
  { key: "both", label: "Compare both" },
  { key: "before", label: "Before only" },
  { key: "after", label: "After only" },
] as const;

type View = (typeof views)[number]["key"];

export default function BrandComparison() {
  const [view, setView] = useState<View>("both");
  const sizes =
    view === "both"
      ? "(max-width: 767px) 85vw, (max-width: 1023px) 43vw, 460px"
      : "(max-width: 767px) 85vw, 640px";

  return (
    <div>
      <div
        role="group"
        aria-label="Logo comparison view"
        className="mb-5 flex flex-wrap gap-2"
      >
        {views.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
              view === key
                ? "border-blue-300 bg-blue-300 text-slate-950"
                : "border-slate-600 bg-slate-950 text-slate-200 hover:border-blue-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        className={
          view === "both"
            ? "grid grid-cols-1 gap-5 md:grid-cols-2"
            : "mx-auto max-w-[640px]"
        }
      >
        {view !== "after" && (
          <figure className="overflow-hidden rounded-xl border border-white/15 bg-slate-950">
            <figcaption className="px-4 py-3">
              <span className="text-sm font-bold text-slate-200">Before</span>
              <p className="text-sm text-slate-400">Original logo supplied by the business</p>
            </figcaption>
            <div className="relative aspect-square overflow-hidden bg-[#f2f2f2]">
              <Image
                src="/perfect-storm-automotive-before.webp"
                alt="Original Perfect Storm Automotive logo on a light background with a winged spark plug, crossed tools, halo and paint spray guns."
                fill
                sizes={sizes}
                className="object-cover object-[center_30%]"
                draggable={false}
              />
            </div>
          </figure>
        )}

        {view !== "before" && (
          <figure className="overflow-hidden rounded-xl border border-blue-300/30 bg-slate-950">
            <figcaption className="px-4 py-3">
              <span className="text-sm font-bold text-blue-300">After</span>
              <p className="text-sm text-slate-400">Delphia Designs modernization</p>
            </figcaption>
            <div className="relative aspect-square overflow-hidden bg-black">
              <Image
                src="/perfect-storm-automotive-portfolio.webp"
                alt="Watermarked redesigned logo with dimensional chrome lettering, the winged spark plug, crossed tools, a gold halo and candy-red paint rain."
                fill
                sizes={sizes}
                className="object-contain"
                draggable={false}
              />
            </div>
          </figure>
        )}
      </div>
      <p className="mt-3 text-xs text-slate-400">
        The redesigned artwork is shown using a watermarked portfolio display copy.
      </p>
    </div>
  );
}
