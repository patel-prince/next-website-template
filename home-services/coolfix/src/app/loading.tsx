export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center"
    >
      <div
        aria-hidden="true"
        className="h-9 w-9 animate-spin rounded-full border-2 border-border border-t-primary"
      />
      <p className="mt-4 font-mono text-xs text-muted-foreground">
        Loading COOLFIX...
      </p>
    </div>
  );
}
