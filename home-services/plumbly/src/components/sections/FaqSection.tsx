import { ChevronDownIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-border bg-surface px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-semibold tracking-wider text-olive uppercase">
            Questions &amp; Answers
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </Reveal>

        <div className="mt-8 space-y-3">
          {siteConfig.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border bg-surface-soft"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-foreground">
                <span>{faq.question}</span>
                <ChevronDownIcon className="h-4 w-4 shrink-0 text-olive transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="border-t border-border bg-surface px-5 py-4 text-xs leading-6 text-muted-foreground sm:text-sm">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
