"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["Home", "home"],
  ["Philosophy", "philosophy"],
  ["Experience", "experience"],
  ["Gallery", "gallery"],
  ["Reservations", "reservations"]
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-gold/35 bg-bg-primary/88 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <button
          onClick={() => scrollTo("home")}
          className="font-display text-3xl font-semibold tracking-[0.18em] text-gold"
        >
          De Amalux
        </button>

        <div className="hidden items-center gap-9 md:flex">
          {links.map(([label, id]) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-xs font-medium uppercase tracking-[0.24em] text-gold-light/80 transition duration-500 hover:text-gold"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="grid h-11 w-11 place-items-center border border-gold/40 text-gold md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-gold/25 bg-bg-primary/96 transition-all duration-700 md:hidden ${
          open ? "max-h-96 border-t" : "max-h-0 border-t-0"
        }`}
      >
        <div className="grid gap-1 px-5 pb-5">
          {links.map(([label, id]) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="py-4 text-left text-sm uppercase tracking-[0.22em] text-gold-light"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
