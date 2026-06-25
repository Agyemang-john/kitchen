import Link from "next/link";

const columns = [
  {
    title: "Our Services",
    links: [
      ["Cook For Me", "/meals"],
      ["Get My Ingredients", "/recipes"],
      ["Supermarket", "/grocery"],
    ],
  },
  {
    title: "Customer Care",
    links: [
      ["Track Your Order", "/account/orders"],
      ["Delivery Areas", "/delivery"],
      ["Help Center", "/help"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Ella's Kitchen", "/about"],
      ["Become a Rider", "/riders"],
      ["Contact Us", "/contact"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-wm-line bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <p className="text-lg font-extrabold text-wm-blue">
            Ella's<span className="text-wm-spark-dark"> Kitchen</span>
          </p>
          <p className="mt-2 text-sm text-wm-muted">
            Cook for me, get my ingredients, or shop the supermarket — all in one
            basket. Proudly serving Ghana.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-3 text-sm font-bold text-wm-ink">{col.title}</h4>
            <ul className="space-y-2 text-sm text-wm-muted">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="hover:text-wm-blue">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-wm-line py-4 text-center text-xs text-wm-muted">
        © {new Date().getFullYear()} Ella's Kitchen. Mobile Money & card payments accepted.
      </div>
    </footer>
  );
}
