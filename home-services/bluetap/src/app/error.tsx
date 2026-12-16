"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-xs font-semibold text-primary uppercase">
        Something went wrong
      </p>
      <h1 className="mt-2 font-serif text-2xl font-semibold text-foreground">
        Unable to load page
      </h1>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded-sm bg-primary px-5 py-2.5 font-mono text-xs font-bold text-primary-foreground"
      >
        TRY AGAIN
      </button>
    </div>
  );
}
