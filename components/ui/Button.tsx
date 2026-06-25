import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "spark" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-wm-blue text-white hover:bg-wm-blue-dark",
  spark: "bg-wm-spark text-wm-blue-ink hover:bg-wm-spark-dark",
  outline: "border border-wm-blue text-wm-blue hover:bg-wm-sky/40",
  ghost: "text-wm-blue hover:bg-wm-sky/40",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-base",
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
  children: ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  full,
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${full ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
