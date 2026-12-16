"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  DropletsIcon,
  FlameIcon,
  WavesIcon,
  WrenchIcon,
} from "@/components/Icons";
import { siteConfig, type QuickServiceItem } from "@/data/site";

function QuickIcon({ icon }: { icon: QuickServiceItem["icon"] }) {
  if (icon === "droplets") return <DropletsIcon className="h-6 w-6" />;
  if (icon === "waves") return <WavesIcon className="h-6 w-6" />;
  if (icon === "flame") return <FlameIcon className="h-6 w-6" />;
  return <WrenchIcon className="h-6 w-6" />;
}

export function HeroSection() {
  const { hero, quickServices } = siteConfig;
  const [activeBadgeId, setActiveBadgeId] = useState(hero.badges[0].id);
  const activeBadge =
    hero.badges.find((b) => b.id === activeBadgeId) ?? hero.badges[0];

  return (
    <section className="relative bg-background pb-10">
      {/* Olive Hero Band */}
      <div className="bg-olive pt-10 pb-20 text-olive-foreground sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left headline & CTAs */}
            <div className="lg:col-span-5">
              <h1 className="animate-fade-up font-display text-5xl leading-[0.95] font-extrabold tracking-tight uppercase sm:text-6xl">
                <span className="block text-white">{hero.headlineTop}</span>
                <span className="block text-[#e6dbc7]">
                  {hero.headlineAccent}
                </span>
              </h1>
              <p className="animate-fade-up-1 mt-4 max-w-md text-sm leading-6 text-white/85 sm:text-base">
                {hero.description}
              </p>

              <div className="animate-fade-up-2 mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={hero.primaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#ede4d3] px-6 text-xs font-bold tracking-wider text-[#232b18] transition-colors hover:bg-white"
                >
                  {hero.primaryCta.label}
                </Link>
                <Link
                  href={hero.secondaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#ede4d3]/60 px-6 text-xs font-bold tracking-wider text-white transition-colors hover:bg-white/10"
                >
                  {hero.secondaryCta.label}
                </Link>
              </div>
            </div>

            {/* Right visual with interactive floating LEAK / DRAIN / REPAIR pills */}
            <div className="lg:col-span-7">
              <div className="relative">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-4 border-[#ede4d3]/25 bg-[#f7f2e8] shadow-xl">
                  <Image
                    src={hero.imageSrc}
                    alt={hero.imageAlt}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>

                {/* Floating pill badges */}
                <button
                  type="button"
                  onClick={() => setActiveBadgeId("leak")}
                  aria-pressed={activeBadgeId === "leak"}
                  className={`absolute -top-3 left-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold tracking-wider shadow-md transition-all sm:left-6 ${
                    activeBadgeId === "leak"
                      ? "border-olive bg-olive text-white ring-2 ring-[#ede4d3]"
                      : "border-[#d9ceb9] bg-[#f7f2e8] text-[#232b18] hover:bg-white"
                  }`}
                >
                  <DropletsIcon className="h-4 w-4" />
                  <span>LEAK</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveBadgeId("drain")}
                  aria-pressed={activeBadgeId === "drain"}
                  className={`absolute top-1/2 -right-2 inline-flex -translate-y-1/2 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold tracking-wider shadow-md transition-all sm:-right-3 ${
                    activeBadgeId === "drain"
                      ? "border-olive bg-olive text-white ring-2 ring-[#ede4d3]"
                      : "border-[#d9ceb9] bg-[#f7f2e8] text-[#232b18] hover:bg-white"
                  }`}
                >
                  <WavesIcon className="h-4 w-4" />
                  <span>DRAIN</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveBadgeId("repair")}
                  aria-pressed={activeBadgeId === "repair"}
                  className={`absolute -bottom-3 left-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold tracking-wider shadow-md transition-all sm:left-10 ${
                    activeBadgeId === "repair"
                      ? "border-olive bg-olive text-white ring-2 ring-[#ede4d3]"
                      : "border-[#d9ceb9] bg-[#f7f2e8] text-[#232b18] hover:bg-white"
                  }`}
                >
                  <WrenchIcon className="h-4 w-4" />
                  <span>REPAIR</span>
                </button>
              </div>

              <p className="mt-6 rounded-xl border border-white/15 bg-black/20 px-4 py-2.5 text-xs text-white/90">
                <strong className="font-mono text-[#e6dbc7]">
                  {activeBadge.label}:
                </strong>{" "}
                {activeBadge.tip}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating White 4-Icon Quick Service Bar */}
      <div className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-border rounded-2xl border border-border bg-surface shadow-lg sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {quickServices.map((item) => (
            <Link
              key={item.id}
              href={`/contact?service=${item.id}`}
              className="group flex flex-col items-center justify-center gap-2.5 px-4 py-6 text-center transition-colors hover:bg-surface-soft first:rounded-tl-2xl last:rounded-br-2xl sm:first:rounded-l-2xl sm:last:rounded-r-2xl"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-olive/10 text-olive transition-colors group-hover:bg-olive group-hover:text-olive-foreground">
                <QuickIcon icon={item.icon} />
              </span>
              <span className="font-display text-sm font-extrabold tracking-wide text-foreground uppercase">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
