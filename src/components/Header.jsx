import { useState } from "react";
import { navigationLinks, smartwatch, smartwatchLogo } from "../data/smartwatchData.js";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/10 px-5 py-3 backdrop-blur-xl sm:px-[5%]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-5"
      >
        <a
          href="#top"
          aria-label={`${smartwatch.name} home`}
          className="site-brand shrink-0 rounded-md bg-white px-2 py-1.5"
          onClick={closeMenu}
        >
          <img src={smartwatchLogo} alt={smartwatch.name} className="h-8 w-auto" />
        </a>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-white/20 text-xl min-[821px]:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <div
          id="site-navigation"
          className={`${menuOpen ? "flex" : "hidden"} site-navigation absolute inset-x-0 top-full flex-col gap-1 border-b border-white/10 px-5 py-4 min-[821px]:static min-[821px]:flex min-[821px]:flex-row min-[821px]:items-center min-[821px]:gap-5 min-[821px]:border-0 min-[821px]:bg-transparent min-[821px]:p-0`}
        >
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="site-nav-link rounded-md px-3 py-2 text-sm font-medium text-white/75 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#overview"
            onClick={closeMenu}
            className="site-nav-cta rounded-full bg-[var(--acc)] px-5 py-3 text-center text-sm font-bold text-[var(--acc-ink)] transition hover:brightness-110"
          >
            Product details
          </a>
        </div>
      </nav>
    </header>
  );
}
