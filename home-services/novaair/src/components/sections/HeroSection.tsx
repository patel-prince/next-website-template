import Image from "next/image";
import Link from "next/link";
import {
  CalendarIcon,
  ClipboardIcon,
  ClockIcon,
  HeadphonesIcon,
  PhoneIcon,
  SettingsIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserCheckIcon,
  WrenchIcon,
} from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { siteConfig } from "@/data/site";

function HighlightIcon({
  icon,
}: {
  icon: "wrench" | "settings" | "sparkles" | "clipboard";
}) {
  if (icon === "wrench") return <WrenchIcon className="h-5 w-5" />;
  if (icon === "settings") return <SettingsIcon className="h-5 w-5" />;
  if (icon === "sparkles") return <SparklesIcon className="h-5 w-5" />;
  return <ClipboardIcon className="h-5 w-5" />;
}

export function HeroSection() {
  const { hero, quickHighlights } = siteConfig;

  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left editorial CTA block */}
          <div className="lg:col-span-6">
            <p className="animate-tracking-settle font-mono text-xs font-bold tracking-wider text-primary uppercase">
              {hero.eyebrow}
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-foreground uppercase sm:text-5xl">
              <MaskedWords text={hero.headlineLead} immediate staggerMs={55} />
              <span className="relative mt-1 inline-block text-primary">
                <MaskedWords
                  text={hero.headlineAccent}
                  immediate
                  delayMs={200}
                  staggerMs={65}
                />
                <span
                  aria-hidden="true"
                  className="animate-accent-sweep mt-1 block h-1 w-full bg-primary"
                />
              </span>
            </h1>
            <p className="animate-fade-up-2 mt-4 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
              {hero.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-none bg-primary px-5 text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <CalendarIcon className="h-4 w-4" />
                <span>{hero.primaryCta.label}</span>
              </Link>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-none border border-border bg-background px-5 text-xs font-bold tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <PhoneIcon className="h-4 w-4 text-primary" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* 3 Sharp trust badges */}
            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-3">
              {hero.badges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-border bg-background text-primary">
                    {badge.icon === "user" && (
                      <UserCheckIcon className="h-4 w-4" />
                    )}
                    {badge.icon === "shield" && (
                      <ShieldCheckIcon className="h-4 w-4" />
                    )}
                    {badge.icon === "clock" && (
                      <ClockIcon className="h-4 w-4" />
                    )}
                  </span>
                  <span className="text-xs leading-tight font-semibold text-foreground">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right full-bleed sharp technician photo + 24/7 support card */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none border border-border bg-background">
              <Image
                src={hero.imageSrc}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Sharp 24/7 support overlay card */}
            <div className="mt-3 flex items-center gap-3.5 rounded-none border border-border bg-background p-4 shadow-md sm:absolute sm:right-4 sm:bottom-4 sm:mt-0">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-primary text-primary-foreground">
                <HeadphonesIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">
                  {hero.supportCard.title}
                </p>
                <p className="text-sm font-extrabold tracking-wide text-primary">
                  {hero.supportCard.highlight}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {hero.supportCard.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column navy quick-feature strip */}
        <div className="mt-8 grid divide-y divide-white/10 bg-navy text-navy-foreground sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {quickHighlights.map((item, idx) => (
            <div key={item.id} className="group flex items-start gap-3.5 p-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-105">
                <HighlightIcon icon={item.icon} />
              </span>
              <div>
                <h2 className="text-xs font-extrabold tracking-wider uppercase transition-all duration-300 group-hover:tracking-[0.12em]">
                  <MaskedWords
                    text={item.title}
                    immediate
                    delayMs={260 + idx * 70}
                    staggerMs={40}
                  />
                </h2>
                <p className="mt-1 text-xs leading-4 text-white/75">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
