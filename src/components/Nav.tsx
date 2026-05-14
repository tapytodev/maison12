"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navData } from "@/data/nav.data";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-serif italic text-2xl tracking-tight text-foreground">
            {navData.logo}
          </span>
          <span className="hidden md:inline text-[10px] uppercase tracking-[0.3em] text-primary">
            Bistro
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navData.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[11px] uppercase tracking-[0.22em] text-foreground/70 hover:text-primary transition-colors duration-500"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <a
          href={navData.cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-primary border border-primary/40 px-5 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-500"
        >
          {navData.cta.label}
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-foreground p-2"
          aria-label="Menü"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border/60">
          <div className="px-6 py-8 flex flex-col gap-6">
            {navData.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.22em] text-foreground/80 hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={navData.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-[11px] uppercase tracking-[0.22em] text-primary border border-primary/40 px-5 py-3 mt-2"
            >
              {navData.cta.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
