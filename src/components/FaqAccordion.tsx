/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FAQS } from "../data";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div id="faq-accordion-component" className="space-y-4 max-w-2xl mx-auto">
      <div className="border-b border-neutral-900 pb-4 mb-6">
        <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wide flex items-center space-x-2">
          <HelpCircle className="w-5 h-5 text-amber-500" />
          <span>General Saloon FAQ</span>
        </h3>
        <p className="text-xs text-neutral-400 mt-1">
          Everything you need to know about preparing for your Roaring Fork visit.
        </p>
      </div>

      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`border rounded-xl transition-colors duration-200 overflow-hidden ${
              isOpen
                ? "bg-neutral-900/60 border-neutral-800"
                : "bg-neutral-950 border-neutral-900/80 hover:border-neutral-800"
            }`}
          >
            <button
              id={`faq-toggle-${idx}`}
              type="button"
              onClick={() => toggleIndex(idx)}
              className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
            >
              <span className="font-sans font-semibold text-xs sm:text-sm text-white tracking-wide leading-snug">
                {faq.q}
              </span>
              <span className={`p-1 bg-neutral-900 border border-neutral-800 rounded-md text-amber-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
            </button>

            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen ? "max-h-40 border-t border-neutral-900" : "max-h-0"
              }`}
            >
              <div className="p-4 text-xs text-neutral-400 leading-relaxed bg-neutral-900/30">
                {faq.a}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
