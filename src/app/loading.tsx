export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center"
    >
      <div
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-3 border-mint-card border-t-primary"
      />
      <p className="mt-4 text-sm font-medium text-muted-foreground">
        Loading EcoBreeze...
      </p>
    </div>
  );
}
