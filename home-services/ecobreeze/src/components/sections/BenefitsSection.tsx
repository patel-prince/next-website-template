import {
  AirQualityIcon,
  CheckCircleIcon,
  ShieldLeafIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig, type BenefitCard } from "@/data/site";

const CARD_STYLES: Record<BenefitCard["variant"], string> = {
  emerald: "bg-primary text-white",
  teal: "bg-teal-card text-white",
  mint: "bg-mint-card text-foreground",
};

const ICON_STYLES: Record<BenefitCard["variant"], string> = {
  emerald: "text-white",
  teal: "text-white",
  mint: "text-primary",
};

const DESCRIPTION_STYLES: Record<BenefitCard["variant"], string> = {
  emerald: "text-white/90",
  teal: "text-white/90",
  mint: "text-foreground/80",
};

function BenefitCardIcon({
  icon,
  className,
}: {
  icon: BenefitCard["icon"];
  className?: string;
}) {
  switch (icon) {
    case "air":
      return <AirQualityIcon className={className} />;
    case "check":
      return <CheckCircleIcon className={className} />;
    case "shield":
      return <ShieldLeafIcon className={className} />;
  }
}

export function BenefitsSection() {
  const { benefitsSection, metrics } = siteConfig;

  return (
    <section
      id="health-benefits"
      className="scroll-mt-28 bg-background px-4 pt-8 pb-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {benefitsSection.title}
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground sm:text-base">
            {benefitsSection.subtitle}
          </p>
          <p className="mt-4 text-xs font-semibold tracking-wide text-foreground">
            {benefitsSection.eyebrow}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {benefitsSection.cards.map((card, index) => (
            <Reveal key={card.title} delayMs={index * 100}>
              <div
                className={`group flex h-full flex-col items-center rounded-xl px-6 py-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${CARD_STYLES[card.variant]}`}
              >
                <BenefitCardIcon
                  icon={card.icon}
                  className={`h-10 w-10 transition-transform duration-300 group-hover:scale-110 ${ICON_STYLES[card.variant]}`}
                />
                <h3 className="mt-4 text-lg font-bold tracking-tight">
                  {card.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${DESCRIPTION_STYLES[card.variant]}`}
                >
                  {card.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Impact metrics strip */}
        <Reveal delayMs={180}>
          <dl className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-mint-soft/55 px-6 py-6 sm:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <dt className="text-xs font-medium text-muted-foreground">
                  {metric.label}
                </dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
