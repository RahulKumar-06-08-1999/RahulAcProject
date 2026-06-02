"use client";

import { useState } from "react";
import { Icon } from "./Icons";

export default function FAQSection({ items = [], title = "Frequently Asked Questions", subtitle }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section bg-white">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">FAQ</span>
          <h2 className="heading-2 mt-3">{title}</h2>
          {subtitle && <p className="text-gray-600 mt-4 text-lg">{subtitle}</p>}
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`rounded-xl border transition-all ${
                  isOpen ? "border-primary-200 bg-primary-50/40" : "border-gray-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-gray-900">{it.q}</span>
                  <span
                    className={`flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <Icon name="chevronDown" className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
                    {it.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
