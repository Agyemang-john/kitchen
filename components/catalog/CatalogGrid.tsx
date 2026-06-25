import type { ReactNode } from "react";

/** Responsive product grid wrapper shared by every catalogue section. */
export default function CatalogGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {children}
    </div>
  );
}
