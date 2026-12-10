"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "#rubros", label: "Rubros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#como-trabajamos", label: "Acompañamiento" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-ola md:px-5 ${
          scrolled
            ? "bg-noche/80 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/10 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <a href="#" aria-label="OlaSys, inicio">
          <Logo negativo />
        </a>
        <nav className="flex items-center gap-1 text-sm font-medium text-niebla">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden rounded-full px-4 py-2 transition-colors hover:bg-white/5 hover:text-white md:inline"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="ml-2 rounded-full bg-turquesa px-4 py-2 font-semibold text-noche transition-colors hover:bg-[#5dd5e3]"
          >
            Contanos tu proyecto
          </a>
        </nav>
      </div>
    </header>
  );
}
