import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-[var(--text-muted)]">
        The page you are looking for could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-sm bg-[var(--brand-accent)] px-6 py-2.5 text-xs font-extrabold tracking-wider text-[var(--brand-accent-text)] uppercase"
      >
        Back to Home
      </Link>
    </section>
  );
}
