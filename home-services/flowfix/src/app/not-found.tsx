import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-xs font-semibold text-primary uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold text-foreground">
        We could not find that page
      </h1>
      <Link
        href="/"
        className="mt-6 rounded-md bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground"
      >
        Back to Home
      </Link>
    </div>
  );
}
