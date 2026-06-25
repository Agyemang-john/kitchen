"use client";

import { useEffect } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In production you'd report this to your logging service.
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:py-28">
      <p className="text-7xl">🍳</p>
      <p className="mt-5 text-sm font-bold uppercase tracking-wide text-wm-blue">
        Something went wrong
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-wm-ink sm:text-4xl">
        Our kitchen hit a snag
      </h1>
      <p className="mx-auto mt-3 max-w-md text-wm-muted">
        We couldn&apos;t finish preparing this page. Please try again — if it keeps
        happening, head back home and start fresh.
      </p>
      {error?.digest && (
        <p className="mt-2 text-xs text-wm-muted">Reference: {error.digest}</p>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={() => reset()}>
          Try again
        </Button>
        <Link href="/">
          <Button size="lg" variant="outline">
            Back to home
          </Button>
        </Link>
      </div>
    </div>
  );
}
