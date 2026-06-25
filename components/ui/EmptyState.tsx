export default function EmptyState({
  emoji = "🤔",
  title,
  hint,
}: {
  emoji?: string;
  title: string;
  hint?: string;
}) {
  return (
    <div className="rounded-card border border-dashed border-wm-line bg-white py-16 text-center">
      <p className="text-5xl">{emoji}</p>
      <p className="mt-3 font-semibold text-wm-ink">{title}</p>
      {hint && <p className="mt-1 text-sm text-wm-muted">{hint}</p>}
    </div>
  );
}
