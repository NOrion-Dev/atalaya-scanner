import { useState } from 'react';

const NAV_LINKS = [
  { href: '#scanner', label: 'SCANNER' },
  { href: '#features', label: 'FEATURES' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#00ffff]/30 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a
          href="#/"
          className="group flex cursor-pointer items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ffff]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#00ffff]/60 bg-[#1a1a2e] shadow-[0_0_14px_rgba(0,255,255,0.3)] transition-all group-hover:border-[#ff006e] group-hover:shadow-[0_0_18px_rgba(255,0,110,0.5)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="h-6 w-6"
              fill="none"
            >
              <path
                d="M16 3.5L5.5 8.2v7.3c0 6.4 4.5 12.2 10.5 13.7 6-1.5 10.5-7.3 10.5-13.7V8.2L16 3.5Z"
                stroke="#00ffff"
                strokeWidth="2"
                fill="#000000"
              />
              <path
                d="M12.5 21.5V13h7v8.5"
                stroke="#ff006e"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M11 13h10l-1.2-3.2h-7.6L11 13Z" fill="#00ffff" />
              <circle cx="16" cy="17" r="1.5" fill="#ffd700" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-[0.14em] text-[#00ffff] neon-glow-cyan sm:text-lg">
              ATALAYA
            </span>
            <span className="block text-[10px] tracking-[0.22em] text-[#ff006e]">
              SCANNER // v0.1
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="cursor-pointer text-xs font-semibold tracking-[0.18em] text-[#c0c0c0] transition-all hover:text-[#00ffff] hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.8)] focus:outline-none focus-visible:text-[#00ffff]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#scanner"
            className="cursor-pointer border border-[#39ff14] bg-[#39ff14]/15 px-4 py-2 text-xs font-bold tracking-[0.16em] text-[#39ff14] shadow-[0_0_14px_rgba(57,255,20,0.3)] transition-all hover:bg-[#39ff14] hover:text-black hover:shadow-[0_0_24px_rgba(57,255,20,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ffff]"
          >
            LAUNCH SCAN
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#00ffff]/40 bg-[#1a1a2e]/80 text-[#00ffff] transition-all hover:border-[#ff006e] hover:text-[#ff006e] md:hidden"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-3 border-t border-[#00ffff]/20 bg-black/95 px-4 py-4 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer py-1 text-xs font-semibold tracking-[0.2em] text-[#c0c0c0] transition-all hover:text-[#00ffff]"
            >
              &gt; {link.label}
            </a>
          ))}
          <a
            href="#scanner"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex cursor-pointer justify-center border border-[#39ff14] bg-[#39ff14]/20 px-4 py-2.5 text-xs font-bold tracking-[0.18em] text-[#39ff14] transition-all hover:bg-[#39ff14] hover:text-black"
          >
            LAUNCH SCAN
          </a>
        </nav>
      )}
    </header>
  );
}
