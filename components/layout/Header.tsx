"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import SearchBar from "./SearchBar";
import ServiceNav from "./ServiceNav";

function Spark() {
  return (
    <span className="grid grid-cols-3 gap-[3px]" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className="h-1.5 w-1.5 rounded-full bg-wm-spark" />
      ))}
    </span>
  );
}

export default function Header() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-wm-blue text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Spark />
          <span className="text-xl font-extrabold tracking-tight">
            Ella's<span className="text-wm-spark"> Kitchen</span>
          </span>
        </Link>

        <div className="mx-2 hidden flex-1 md:block">
          <SearchBar />
        </div>

        <nav className="ml-auto flex items-center gap-5 text-sm">
          <AccountMenu />

          <Link href="/cart" className="relative flex items-center gap-2 hover:underline">
            <span className="relative">
              <CartIcon />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-wm-spark px-1 text-[11px] font-bold text-wm-blue-ink">
                  {count}
                </span>
              )}
            </span>
            <span className="hidden font-semibold lg:inline">Cart</span>
          </Link>
        </nav>
      </div>

      {/* Mobile search */}
      <div className="px-4 pb-3 md:hidden">
        <SearchBar />
      </div>

      <ServiceNav />
    </header>
  );
}

function AccountMenu() {
  const { user, signOut } = useAuth();

  if (!user) {
    return (
      <Link href="/login" className="hidden items-center gap-2 hover:underline sm:flex">
        <UserIcon />
        <span className="leading-tight">
          <span className="block text-[11px] text-white/80">Sign In</span>
          <span className="font-semibold">Account</span>
        </span>
      </Link>
    );
  }

  const first = user.name.split(" ")[0] || "there";
  return (
    <div className="hidden items-center gap-3 sm:flex">
      <span className="flex items-center gap-2">
        <UserIcon />
        <span className="leading-tight">
          <span className="block text-[11px] text-white/80">Hi, {first}</span>
          <span className="font-semibold">Account</span>
        </span>
      </span>
      <button
        onClick={signOut}
        className="rounded-full border border-white/40 px-3 py-1 text-xs font-semibold hover:bg-white/10"
      >
        Sign out
      </button>
    </div>
  );
}

function CartIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="21" r="1.6" />
      <circle cx="18" cy="21" r="1.6" />
      <path d="M2.5 3h2l2.3 12.4a1.5 1.5 0 0 0 1.5 1.2h9.1a1.5 1.5 0 0 0 1.5-1.2L21 7H6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" strokeLinecap="round" />
    </svg>
  );
}
