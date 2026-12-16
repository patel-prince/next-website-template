"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
        Something went wrong
      </h1>
      <button
        type="button"
        onClick={reset}
        className="mt-5 inline-flex rounded-md bg-[var(--brand-accent)] px-6 py-2.5 text-xs font-semibold text-white"
      >
        Try Again
      </button>
    </section>
  );
}
