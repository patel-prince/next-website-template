export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural dot grid */}
      <div className="bg-architect-grid absolute inset-0 opacity-45" />

      {/* Top-left Teal Patina glow */}
      <div
        className="animate-ambient-drift absolute -top-28 -left-24 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, #39998E, transparent 70%)",
        }}
      />

      {/* Mid-right Sunlit Gold & Apricot glow */}
      <div
        className="animate-ambient-drift-reverse absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, #FFAA67, transparent 70%)",
        }}
      />

      {/* Bottom-left Terracotta Coral glow */}
      <div
        className="animate-ambient-drift absolute -bottom-24 left-1/4 h-96 w-96 rounded-full opacity-15 blur-3xl"
        style={{
          background: "radial-gradient(circle, #DA674A, transparent 70%)",
        }}
      />
    </div>
  );
}
