import { navLinks } from "@/data/content";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="font-display text-xl font-extrabold tracking-tight">
          parcel<span className="text-cobalt">.</span>
        </a>
        <div className="flex items-center gap-5">
          <ul className="hidden gap-6 text-sm font-medium sm:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted hover:text-fg">{l.label}</a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
