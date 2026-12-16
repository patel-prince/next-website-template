"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="scroll-mt-24 px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className="font-mono text-xs text-primary-glow">FAQs</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Common Dispatch &amp; Repair Questions
          </h2>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-surface">
            {siteConfig.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `coolfix-faq-${idx}`;
              const triggerId = `coolfix-faq-trigger-${idx}`;
              return (
                <div key={faq.question} className="px-6 py-4">
                  <button
                    id={triggerId}
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {faq.question}
                    </span>
                    <ChevronDownIcon
                      className={`h-4 w-4 shrink-0 text-primary-glow transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "mt-2.5 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
