import { TrustBadgeIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function TrustStripSection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="text-sm font-semibold text-foreground sm:text-base">
            {siteConfig.includedHeader}
          </p>
        </Reveal>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {siteConfig.trustBadges.map((badge, index) => (
            <Reveal key={badge.title} delayMs={index * 90}>
              <div className="group flex items-center justify-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-left shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-sm">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-mint-soft text-primary transition-transform duration-200 group-hover:scale-110">
                  <TrustBadgeIcon name={badge.icon} className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground">
                    {badge.title}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {badge.subtitle}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
