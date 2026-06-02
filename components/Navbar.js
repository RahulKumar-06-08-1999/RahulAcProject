"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, siteConfig, phoneLink, whatsappLink } from "@/lib/siteConfig";
import { Icon } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-soft" : "bg-white"
      }`}
    >
      <div className="container-narrow">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Patna AC Repair home">
            <div className="w-10 h-10 rounded-xl bg-blue-gradient flex items-center justify-center text-white shadow-card group-hover:shadow-hover transition">
              <Icon name="snowflake" className="w-6 h-6" strokeWidth={2} />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-gray-900 text-sm md:text-base">{siteConfig.shortName}</div>
              <div className="text-[10px] md:text-xs text-primary-600 font-semibold">20+ Years Experience</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-3 py-2 rounded-md text-sm font-semibold transition ${
                    active
                      ? "text-primary-700 bg-primary-50"
                      : "text-gray-700 hover:text-primary-700 hover:bg-primary-50"
                  }`}
                >
                  {l.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <a href={phoneLink()} className="btn-primary !py-2 !px-4 text-sm">
              <Icon name="phone" className="w-4 h-4" /> {siteConfig.phoneDisplay}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <Icon name="x" className="w-6 h-6" /> : <Icon name="menu" className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <nav className="container-narrow py-4 space-y-1">
            {navLinks.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`block px-4 py-3 rounded-md text-base font-semibold transition ${
                    active
                      ? "text-primary-700 bg-primary-50"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {l.name}
                </Link>
              );
            })}
            <div className="pt-4 grid grid-cols-2 gap-2">
              <a href={phoneLink()} className="btn-primary !text-sm">
                <Icon name="phone" className="w-4 h-4" /> Call
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp !text-sm"
              >
                <Icon name="whatsapp" className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
