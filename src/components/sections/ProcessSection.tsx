import { ProcessStepIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ProcessSection() {
  const { processSection } = siteConfig;

  return (
    <section
      id="process"
      className="scroll-mt-28 border-y border-border bg-muted/60 px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {processSection.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {processSection.title}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            {processSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSection.steps.map((item, index) => (
            <Reveal key={item.step} delayMs={index * 90}>
              <div className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint-soft text-primary transition-transform duration-300 group-hover:scale-110">
                    <ProcessStepIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-muted-foreground">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground sm:text-sm">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
