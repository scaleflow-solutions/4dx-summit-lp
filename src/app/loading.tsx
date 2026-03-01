// Root loading.tsx — shown during initial navigation before any page resolves.
// Uses a minimal gold bar animation that feels on-brand.

export default function RootLoading() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ivory)]"
      aria-label="Loading…"
      role="status"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Animated gold bar */}
        <div className="relative h-px w-32 overflow-hidden bg-[var(--color-border)]">
          <div className="absolute inset-y-0 left-0 w-1/2 animate-[slide_1.2s_ease-in-out_infinite] bg-[var(--color-gold)]" />
        </div>

        <style>{`
          @keyframes slide {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(200%); }
            100% { transform: translateX(200%); }
          }
        `}</style>
      </div>
    </div>
  );
}
