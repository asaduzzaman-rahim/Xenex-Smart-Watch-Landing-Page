import { navigationLinks, smartwatch, smartwatchLogo } from "../data/smartwatchData.js";

export default function Footer() {
  return (
    <footer className="site-footer border-t border-white/10 px-5 py-8 sm:px-[5%]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <a href="#top" aria-label={`${smartwatch.name} home`} className="w-fit rounded bg-white px-2 py-1">
          <img src={smartwatchLogo} alt={smartwatch.name} className="h-8 w-auto" />
        </a>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className="site-footer__link text-sm text-white/60 hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-xs text-white/45">
          © {new Date().getFullYear()} {smartwatch.name} · {smartwatch.productName}
        </p>
      </div>
    </footer>
  );
}
