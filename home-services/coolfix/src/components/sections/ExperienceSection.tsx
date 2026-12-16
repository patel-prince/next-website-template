import Image from "next/image";
import { CpuIcon, WrenchIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ExperienceSection() {
  const { experienceSection } = siteConfig;

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-border bg-surface/40 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-primary-glow">
                {experienceSection.tag}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {experienceSection.title}
              </h2>
            </div>
            <p className="text-sm leading-6 text-muted-foreground lg:col-span-5">
              {experienceSection.description}
            </p>
          </div>

          <div className="relative mt-10 aspect-[15/8] w-full overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={experienceSection.imageSrc}
              alt={experienceSection.imageAlt}
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {experienceSection.highlights.map((item, idx) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-primary/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-primary-glow transition-transform duration-300 group-hover:scale-110">
                  {idx === 0 ? (
                    <CpuIcon className="h-5 w-5" />
                  ) : (
                    <WrenchIcon className="h-5 w-5" />
                  )}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
