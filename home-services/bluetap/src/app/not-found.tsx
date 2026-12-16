import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-xs font-semibold text-primary uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-foreground">
        We could not find that page
      </h1>
      <Link
        href="/"
        className="mt-6 rounded-sm bg-primary px-5 py-2.5 font-mono text-xs font-bold text-primary-foreground"
      >
        BACK TO HOME
      </Link>
    </div>
  );
}
