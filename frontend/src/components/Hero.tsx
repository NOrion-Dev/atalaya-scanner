export function Hero() {
  return (
    <section
      id="top"
      className="cyber-grid-bg relative overflow-hidden border-b border-[#00ffff]/25"
    >
      {/* Background perspective horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#5d34d0]/30 via-[#ff006e]/10 to-transparent"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 border border-[#ff006e]/50 bg-[#1a1a2e]/80 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#ff10f0] shadow-[0_0_12px_rgba(255,0,110,0.25)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00ffff] shadow-[0_0_8px_#00ffff]" />
            SYSTEM ONLINE // READ-ONLY WATCHTOWER
          </div>

          <h1 className="glitch-text mt-5 text-3xl font-black uppercase leading-[1.08] tracking-[0.06em] text-[#00ffff] sm:text-5xl lg:text-[54px]">
            Atalaya Scanner
          </h1>
          <p className="mt-2 text-lg font-bold tracking-[0.12em] text-[#ff006e] neon-glow-pink sm:text-xl">
            GUARD YOUR AI-BUILT APPS.
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#c0c0c0] sm:text-base">
            Built a website with AI? Paste its link here to check for common mistakes that
            could leak your private keys or user data. We explain everything in plain English
            and never change or harm your site.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#scanner"
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 border-2 border-[#39ff14] bg-[#39ff14] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-black shadow-[0_0_22px_rgba(57,255,20,0.5)] transition-all hover:bg-black hover:text-[#39ff14] hover:shadow-[0_0_30px_rgba(57,255,20,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ffff]"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Start Scanning
            </a>
            <a
              href="#features"
              className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[#39ff14]/75 bg-[#1a1a2e]/70 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#39ff14] shadow-[0_0_16px_rgba(57,255,20,0.2)] transition-all hover:bg-[#39ff14] hover:text-black hover:shadow-[0_0_24px_rgba(57,255,20,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ffff]"
            >
              Inspect Checks
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-[#00ffff]/20 pt-5 text-[11px]">
            <div>
              <p className="font-bold text-[#ffd700]">SAFE CHECK</p>
              <p className="mt-0.5 text-[#c0c0c0]/80">Look only</p>
            </div>
            <div>
              <p className="font-bold text-[#00ffff]">EASY TO READ</p>
              <p className="mt-0.5 text-[#c0c0c0]/80">No jargon</p>
            </div>
            <div>
              <p className="font-bold text-[#ff006e]">3 CHECKS</p>
              <p className="mt-0.5 text-[#c0c0c0]/80">Keys, data &amp; headers</p>
            </div>
          </div>
        </div>

        {/* Right 3D/Abstract Synthwave Watchtower Visual */}
        <div className="lg:col-span-5">
          <div className="pulse-glow-frame relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden border border-[#00ffff]/50 bg-[#070712]">
            {/* Horizon glow */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[56%] h-24 -translate-y-1/2 bg-gradient-to-t from-[#ff006e]/50 via-[#5d34d0]/35 to-transparent blur-xl"
            />

            {/* Retro striped sun */}
            <div
              aria-hidden="true"
              className="synth-sun absolute left-1/2 top-[18%] h-40 w-40 -translate-x-1/2 rounded-full shadow-[0_0_45px_rgba(255,0,110,0.65)] sm:h-44 sm:w-44"
            />

            {/* Wireframe watchtower silhouette */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[22%] h-44 w-28 -translate-x-1/2"
            >
              <div className="mx-auto h-3 w-14 border border-[#00ffff] bg-[#00ffff]/20 shadow-[0_0_12px_#00ffff]" />
              <div className="mx-auto h-8 w-10 border-x-2 border-b-2 border-[#00ffff] bg-black/80 shadow-[inset_0_0_10px_rgba(0,255,255,0.45)]" />
              <div className="mx-auto h-2 w-16 border border-[#ff006e] bg-[#ff006e]/25 shadow-[0_0_12px_#ff006e]" />
              <div className="mx-auto h-28 w-12 border-x-2 border-[#0080ff] bg-black/90 shadow-[0_0_18px_rgba(0,128,255,0.45)]" />
            </div>

            {/* Moving CRT scan beam */}
            <div
              aria-hidden="true"
              className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#00ffff]/20 to-transparent"
            />

            {/* Perspective 80s grid floor */}
            <div
              aria-hidden="true"
              className="absolute inset-x-[-40%] bottom-[-18%] top-[56%] overflow-hidden"
            >
              <div className="synth-perspective-floor h-full w-full" />
            </div>

            {/* Corner HUD markers */}
            <span className="absolute left-3 top-3 text-[10px] tracking-[0.18em] text-[#00ffff]/90">
              SYS // 1986.2026
            </span>
            <span className="absolute right-3 top-3 text-[10px] tracking-[0.18em] text-[#ffd700]">
              HUD:ACTIVE
            </span>
            <span className="absolute bottom-3 left-3 text-[10px] tracking-[0.16em] text-[#ff10f0]">
              TARGET: PUBLIC_HTTP
            </span>
            <span className="absolute bottom-3 right-3 text-[10px] tracking-[0.16em] text-[#00ffff]">
              MODE: PASSIVE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
