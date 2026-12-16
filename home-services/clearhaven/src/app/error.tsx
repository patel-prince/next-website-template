"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
        Something went wrong
      </h1>
      <button
        type="button"
        onClick={reset}
        className="mt-5 inline-flex rounded-sm bg-[var(--brand-accent)] px-6 py-2.5 text-xs font-extrabold tracking-wider text-[var(--brand-accent-text)] uppercase"
      >
        Try Again
      </button>
    </section>
  );
}
