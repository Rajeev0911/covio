"use client";

import { useState } from "react";
import type { Faq } from "@/types";

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="flex flex-col divide-y divide-stone-200">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="group">
            <button
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full flex items-start justify-between gap-8 py-10 md:py-12 text-left cursor-pointer"
              aria-expanded={isOpen}
            >
              <h3 className="font-display text-2xl md:text-3xl font-bold text-stone-800 tracking-tight leading-snug flex-1">
                {faq.question}
              </h3>
              <span
                className="flex-shrink-0 mt-1 w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-500 group-hover:border-[#A79277] group-hover:text-[#A79277] transition-all duration-300"
                aria-hidden="true"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className={`transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}
                >
                  <line x1="8" y1="0" x2="8" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="0" y1="8" x2="16" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                isOpen ? "max-h-[600px] opacity-100 pb-10" : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-lg text-stone-500 leading-relaxed font-medium border-l-2 border-[#A79277] pl-8 max-w-3xl">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
