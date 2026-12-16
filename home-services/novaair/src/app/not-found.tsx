import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-xs font-bold text-primary uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-foreground uppercase">
        We could not find that page
      </h1>
      <Link
        href="/"
        className="mt-6 rounded-none bg-primary px-6 py-3 text-xs font-bold tracking-wider text-primary-foreground"
      >
        BACK TO HOME
      </Link>
    </div>
  );
}
