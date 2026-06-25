import Link from "next/link";
import type { ReactNode } from "react";

function Spark() {
  return (
    <span className="grid grid-cols-3 gap-[3px]" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className="h-2 w-2 rounded-full bg-wm-spark-dark" />
      ))}
    </span>
  );
}

/** Centered, Walmart-style auth card used by the login and signup pages. */
export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-[82vh] max-w-md flex-col justify-center px-4 py-10">
      <Link href="/" className="mb-6 flex items-center justify-center gap-2">
        <Spark />
        <span className="text-2xl font-extrabold tracking-tight text-wm-blue">
          Ella&apos;s<span className="text-wm-spark-dark"> Kitchen</span>
        </span>
      </Link>

      <div className="rounded-card border-wm-line bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-extrabold text-wm-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-wm-muted">{subtitle}</p>}
        <div className="mt-6">{children}</div>
      </div>

      {footer && (
        <p className="mt-5 text-center text-sm text-wm-muted">{footer}</p>
      )}
    </div>
  );
}
