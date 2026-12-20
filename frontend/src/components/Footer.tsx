export function Footer() {
  return (
    <footer
      id="footer"
      className="mt-auto border-t border-[#00ffff]/30 bg-black text-[#c0c0c0]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand + Responsible use */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 bg-[#00ffff] shadow-[0_0_8px_#00ffff]" />
              <span className="text-base font-bold uppercase tracking-[0.18em] text-[#00ffff]">
                Atalaya Scanner
              </span>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#c0c0c0]/85">
              <strong className="text-[#ffd700]">Responsible use:</strong> Only check websites
              you own or have permission to test. Atalaya Scanner only looks at public pages —
              it never tries to break in or change anything.
            </p>
          </div>

          {/* Navigation links */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff10f0]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#scanner" className="cursor-pointer transition-all hover:text-[#00ffff]">
                  Live Scanner
                </a>
              </li>
              <li>
                <a href="#features" className="cursor-pointer transition-all hover:text-[#00ffff]">
                  Security Checks
                </a>
              </li>
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff10f0]">
              Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#/privacy" className="cursor-pointer transition-all hover:text-[#39ff14]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#/terms" className="cursor-pointer transition-all hover:text-[#39ff14]">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-[11px] text-[#c0c0c0]/70 sm:flex-row">
          <p>&copy; 2026 Atalaya Scanner. Licensed under MIT.</p>
          <p className="tracking-[0.14em] text-[#00ffff]/80">
            PASSIVE // READ-ONLY // WATCHTOWER
          </p>
        </div>
      </div>
    </footer>
  );
}
