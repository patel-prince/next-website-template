import { ChevronDownIcon } from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="animate-tracking-settle font-mono text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
            Questions &amp; Answers
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            <MaskedWords text="Frequently Asked Questions" />
          </h2>
        </Reveal>

        <div className="mt-8 space-y-3">
          {siteConfig.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-sm border border-border bg-surface"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-foreground">
                <span>{faq.question}</span>
                <ChevronDownIcon className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="border-t border-border bg-background px-5 py-4 text-xs leading-6 text-muted-foreground sm:text-sm">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
