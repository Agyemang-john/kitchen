import type { ReactNode } from "react";

export default function SectionHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-wide text-wm-blue">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-extrabold text-wm-ink">{title}</h2>
      </div>
      {children}
    </div>
  );
}
