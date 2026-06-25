import type { ReactNode } from "react";

export default function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "green" | "spark" | "blue";
}) {
  const tones = {
    neutral: "bg-wm-gray text-wm-muted",
    green: "bg-wm-green/10 text-wm-green",
    spark: "bg-wm-spark/20 text-wm-spark-dark",
    blue: "bg-wm-sky/50 text-wm-blue-dark",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
