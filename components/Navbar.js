"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/hours", label: "Hours & Location" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-[#6B3A2A] text-[#F5E6D0] shadow-md">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo / Name */}
        <Link
          href="/"
          className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-wide hover:text-[#C8873A] transition-colors"
        >
          Jitterz Coffee & Espresso
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 text-sm font-medium">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`hover:text-[#C8873A] transition-colors ${
                  pathname === href ? "text-[#C8873A] underline underline-offset-4" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-[#F5E6D0] transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[#F5E6D0] transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[#F5E6D0] transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden bg-[#6B3A2A] border-t border-[#7A6050] px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className={`block py-2 hover:text-[#C8873A] transition-colors ${
                  pathname === href ? "text-[#C8873A]" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
