import Link from "next/link";
import type { Category } from "@/lib/types";

/** Walmart-style department tree: top-level departments with their aisles
 *  nested beneath. Scales to any depth the backend returns. */
export default function DepartmentNav({
  tree,
  activeId,
}: {
  tree: Category[];
  activeId?: string;
}) {
  const linkCls = (id: number) =>
    `block rounded px-2 py-1.5 hover:bg-wm-sky/40 ${
      activeId === String(id) ? "font-semibold text-wm-blue" : "text-wm-ink"
    }`;

  return (
    <div className="rounded-card border border-wm-line bg-white p-4">
      <h3 className="mb-2 text-sm font-bold">Departments</h3>
      <ul className="space-y-1 text-sm">
        <li>
          <Link
            href="/grocery"
            className={`block rounded px-2 py-1.5 hover:bg-wm-sky/40 ${
              !activeId ? "font-semibold text-wm-blue" : "text-wm-ink"
            }`}
          >
            🏬 All departments
          </Link>
        </li>
        {tree.map((dept) => (
          <li key={dept.id}>
            <Link href={`/grocery?category=${dept.id}`} className={linkCls(dept.id)}>
              <span className="mr-1">{dept.icon}</span>
              {dept.name}
            </Link>
            {dept.children && dept.children.length > 0 && (
              <ul className="ml-3 border-l border-wm-line pl-2">
                {dept.children.map((aisle) => (
                  <li key={aisle.id}>
                    <Link
                      href={`/grocery?category=${aisle.id}`}
                      className={`block rounded px-2 py-1 text-[13px] hover:bg-wm-sky/40 ${
                        activeId === String(aisle.id)
                          ? "font-semibold text-wm-blue"
                          : "text-wm-muted"
                      }`}
                    >
                      <span className="mr-1">{aisle.icon}</span>
                      {aisle.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
