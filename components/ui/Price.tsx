import { money } from "@/lib/format";

interface Props {
  value: number | string;
  compareAt?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = { sm: "text-base", md: "text-lg", lg: "text-2xl" };

export default function Price({ value, compareAt, size = "md", className = "" }: Props) {
  const showCompare =
    compareAt && parseFloat(compareAt) > parseFloat(String(value));
  return (
    <span className={`flex items-baseline gap-2 ${className}`}>
      <span className={`font-bold text-wm-ink ${sizeMap[size]}`}>{money(value)}</span>
      {showCompare && (
        <span className="text-sm text-wm-muted line-through">{money(compareAt!)}</span>
      )}
    </span>
  );
}
