"use client";

export function AuthDivider({ label = "or" }: { label?: string }) {
  return (
    <div className="my-5 flex items-center gap-3 text-xs text-wm-muted">
      <span className="h-px flex-1 bg-wm-line" />
      {label}
      <span className="h-px flex-1 bg-wm-line" />
    </div>
  );
}

/** Decorative social sign-in buttons that, in the prototype, just continue as a
 *  demo user via the supplied callback. */
export function SocialButtons({ onContinue }: { onContinue: (provider: string) => void }) {
  const base =
    "flex w-full items-center justify-center gap-2 rounded-full border border-wm-line bg-white py-2.5 text-sm font-semibold text-wm-ink transition hover:bg-wm-gray";
  return (
    <div className="space-y-2">
      <button type="button" className={base} onClick={() => onContinue("Google")}>
        <span className="text-base">🔵</span> Continue with Google
      </button>
      <button type="button" className={base} onClick={() => onContinue("Apple")}>
        <span className="text-base"></span> Continue with Apple
      </button>
    </div>
  );
}
