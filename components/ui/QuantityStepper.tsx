"use client";

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
}

export default function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  size = "md",
}: Props) {
  const dim = size === "sm" ? "h-8 w-8 text-sm" : "h-10 w-10";
  const btn =
    "flex items-center justify-center rounded-full border border-wm-line bg-white font-bold text-wm-blue transition hover:border-wm-blue disabled:opacity-40";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Decrease"
        className={`${btn} ${dim}`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        −
      </button>
      <span className="w-8 text-center font-semibold tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Increase"
        className={`${btn} ${dim}`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
      >
        +
      </button>
    </div>
  );
}
