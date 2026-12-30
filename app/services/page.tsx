"use client";

import { useState } from "react";

export default function ServicesPage() {
  const services = [
    {
      key: "software",
      title: "Custom Software Development",
      text: `Tailored software and internal systems built around your workflow.
We design tools that solve real problems without unnecessary complexity —
from user-facing interfaces to backend logic and integrations.`,
      color: "bg-blue-900/40 text-blue-300 border-blue-500/40",
    },
    {
      key: "backend",
      title: "Backend Systems & API Development",
      text: `Reliable backend architecture, APIs, and data flows that power the business.
We build systems that handle growth, automation, and operational complexity with clean, scalable logic.`,
      color: "bg-orange-900/40 text-orange-300 border-orange-500/40",
    },
    {
      key: "businessSoftware",
      title: "Business-Specific Custom Software",
      text: `Software built specifically for your business operations, workflows, and industry needs.
We eliminate bottlenecks, reduce manual work, and streamline daily operations —
from process design to implementation and support.`,
      color: "bg-yellow-900/40 text-yellow-300 border-yellow-500/40",
    },
    {
      key: "websites",
      title: "Website Design & Redesign",
      text: `Custom website design, development, and modernization for businesses that need a fresh or updated website.
No bloated templates — just clean, efficient builds that load fast and work everywhere.`,
      color: "bg-purple-900/40 text-purple-300 border-purple-500/40",
    },
    {
      key: "mobile",
      title: "Mobile Applications",
      text: `Cross-platform mobile apps built for real users.
We focus on speed, usability, and seamless experiences across both iOS and Android.`,
      color: "bg-green-900/40 text-green-300 border-green-500/40",
    },
    {
      key: "brand",
      title: "Logo Design, Branding & Rebranding",
      text: `Logo design, visual identity, brand design, and redesign that strengthen your brand.
Clean, modern, intentional — no generic templates or recycled assets.`,
      color: "bg-red-900/40 text-red-300 border-red-500/40",
    },
    {
      key: "automation",
      title: "Business Automation",
      text: `Streamline repetitive tasks and connect your systems to save time.
We build automation that actually works — not fragile, over-engineered corporate solutions.`,
      color: "bg-yellow-900/40 text-yellow-300 border-yellow-500/40",
    },
    {
      key: "ai",
      title: "AI Integration & Assistance",
      text: `Practical AI integrations for question-answering, connected workflows,
content assistance, and internal business tools. We evaluate the data,
privacy, accuracy, and operational fit before recommending an implementation.`,
      color: "bg-teal-900/40 text-teal-300 border-teal-500/40",
    },
  ];

  const [selected, setSelected] = useState(services[0]);

  return (
    <section className="min-h-screen px-6 pt-20 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-10 text-blue-300">Services</h1>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* LEFT SIDE — UNIQUE COLOR SERVICE LIST */}
        <div className="flex flex-col gap-4">
          {services.map((service) => (
            <button
              key={service.key}
              onClick={() => setSelected(service)}
              className={`text-left p-3 rounded-lg border transition ${
                selected.key === service.key
                  ? `${service.color} border`
                  : "bg-black/40 text-gray-300 border-gray-700"
              }`}
            >
              {service.title}
            </button>
          ))}
        </div>

        {/* RIGHT SIDE — SELECTED SERVICE */}
        <div className="md:col-span-2 bg-black/40 rounded-xl p-6">
          <h2 className={`text-2xl font-semibold mb-4 ${selected.color.split(" ")[1]}`}>
            {selected.title}
          </h2>
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">
            {selected.text}
          </p>
        </div>

      </div>
    </section>
  );
}
