"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary-glow">
        System Alert
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        Please retry loading this page or return to the homepage.
      </p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center rounded-lg bg-primary px-5 text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-lg border border-border bg-surface px-5 text-xs font-semibold text-foreground hover:border-primary/50"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
