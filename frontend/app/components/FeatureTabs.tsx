"use client";

import { useState } from "react";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    content:
      "The XT-900 is not a tool — it is a statement. Engineered over 4 years of research, it delivers unmatched clinical performance in a body sculpted from aerospace-grade titanium.",
  },
  {
    id: "materials",
    label: "Materials",
    content:
      "Aerospace-grade titanium, ceramic bearings and surgical silicone create a unit that is durable, responsive and easily sterilized for repeated clinical use.",
  },
  {
    id: "precision",
    label: "Precision",
    content:
      "Every bearing, every surface and every airflow chamber is optimized for repeatable accuracy, torque control and surgeon confidence in even the most demanding cases.",
  },
];

export default function FeatureTabs() {
  const [active, setActive] = useState("overview");
  const current = tabs.find((tab) => tab.id === active);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
      <div className="mb-6 flex flex-wrap gap-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active === tab.id ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <p className="text-base leading-8 text-slate-600">{current?.content}</p>
    </div>
  );
}
