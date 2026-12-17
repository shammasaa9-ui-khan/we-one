"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "PAGE 01 – INVITATION" },
  { href: "/our-speakers", label: "PAGE 02 – OUR SPEAKERS" },
  { href: "/event-details", label: "PAGE 03 – EVENT DETAILS" },
  { href: "/final-invitation", label: "PAGE 04 – FINAL INVITATION" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D9AD51]/35 bg-[#FFF9EC]/90 backdrop-blur-md">
      <nav
        aria-label="Invitation Navigation"
        className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          className="font-serif text-sm sm:text-base font-semibold tracking-[0.22em] text-[#64133F] shrink-0"
        >
          WE ONE
        </Link>

        <ul className="flex items-center gap-1.5 sm:gap-4 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className={`inline-block rounded-full px-3 py-1.5 font-serif text-[10px] sm:text-xs tracking-[0.14em] transition-colors ${
                    isActive
                      ? "bg-[#64133F] text-[#FFF9EC] border border-[#D9AD51]/60 shadow-xs"
                      : "text-[#64133F]/80 hover:bg-[#64133F]/10 hover:text-[#64133F]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
