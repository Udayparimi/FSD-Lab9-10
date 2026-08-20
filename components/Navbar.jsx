"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/registration", label: "Registration" },
  { href: "/payments", label: "Payments" },
  { href: "/reports", label: "Reports" },
  { href: "/analytics", label: "Analytics" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function linkClass(href) {
    const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return isActive ? "text-gold" : "hover:text-gold duration-300";
  }

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#1B1714]/95 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-5 sm:px-8 py-4 sm:py-5">
        <Link href="/" className="text-2xl font-bold text-gold" onClick={() => setOpen(false)}>
          HotelPay
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-10 font-medium">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass(link.href)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-2xl text-gold"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-5 pb-5 font-medium border-t border-border">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block py-3 ${linkClass(link.href)}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
