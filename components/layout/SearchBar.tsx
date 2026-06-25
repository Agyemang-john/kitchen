"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/grocery?search=${encodeURIComponent(term)}` : "/grocery");
  };

  return (
    <form
      onSubmit={submit}
      className="flex w-full items-center rounded-full bg-white pl-5 pr-1.5 shadow-sm"
    >
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search meals, ingredients and groceries"
        className="h-11 flex-1 bg-transparent text-sm text-wm-ink outline-none placeholder:text-wm-muted"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-wm-blue text-white transition hover:bg-wm-blue-dark"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );
}
