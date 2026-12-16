"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CheckIcon,
  ChevronDownIcon,
  DropletsIcon,
  FlameIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { FAQ_ITEMS, SPECIALTY_TABS } from "@/data/site";

export function SpecialtyAndFaqSection() {
  const [activeTab, setActiveTab] = useState<
    "water-treatment" | "water-heaters"
  >("water-treatment");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#water-heaters") {
        setActiveTab("water-heaters");
      } else if (window.location.hash === "#water-treatment") {
        setActiveTab("water-treatment");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const currentTab =
    SPECIALTY_TABS.find((t) => t.id === activeTab) ?? SPECIALTY_TABS[0];

  return (
    <section
      id="specialty"
      className="bg-[var(--bg-surface)] py-14 sm:py-16"
      aria-labelledby="specialty-heading"
    >
      <span id="water-treatment" className="sr-only" />
      <span id="water-heaters" className="sr-only" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Water Treatment & Water Heaters Tabbed Showcase */}
        <div className="lg:col-span-6">
          <Reveal>
            <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-primary)] uppercase">
              Clean Water & Endless Hot Water
            </p>
            <h2
              id="specialty-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]"
            >
              Water Treatment & Water Heaters
            </h2>

            <div className="mt-5 flex gap-2">
              {SPECIALTY_TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                const Icon =
                  tab.id === "water-treatment" ? DropletsIcon : FlameIcon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 rounded-xs px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition ${
                      isActive
                        ? "bg-[var(--brand-primary)] text-white shadow-xs"
                        : "border border-[var(--border-subtle)] bg-[var(--card-bg)] text-[var(--text-primary)] hover:border-[var(--brand-primary)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-sm border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-xs">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {currentTab.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {currentTab.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {currentTab.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <Link
                  href={`/contact?service=${currentTab.id}`}
                  className="inline-flex items-center rounded-xs bg-[var(--brand-accent)] px-5 py-2.5 text-xs font-bold tracking-wider text-[var(--brand-accent-text)] uppercase transition hover:bg-[var(--brand-accent-hover)]"
                >
                  Schedule {currentTab.label} Quote
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: Quick Answers FAQ Accordion */}
        <div className="lg:col-span-6">
          <Reveal delayMs={80}>
            <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-primary)] uppercase">
              Common Questions
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]">
              Frequently Asked Questions
            </h2>

            <div className="mt-5 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--card-bg)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[var(--text-primary)] transition hover:bg-[var(--bg-surface)]"
                    >
                      <span>{item.question}</span>
                      <ChevronDownIcon
                        className={`h-4 w-4 shrink-0 text-[var(--brand-primary)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[var(--border-subtle)] px-5 py-3.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
