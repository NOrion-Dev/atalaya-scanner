export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-t border-[#ff006e]/35 bg-gradient-to-r from-[#1a1a2e] via-[#1b0724] to-[#081b2e] py-16 sm:py-20"
    >
      <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#ffd700]">
          Before You Share Your Site
        </p>
        <h2
          id="final-cta-heading"
          className="glitch-text mt-3 text-2xl font-black uppercase tracking-[0.08em] text-[#00ffff] sm:text-4xl"
        >
          Give Your Website a Quick Check
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#c0c0c0] sm:text-base">
          It only takes a moment to run a safe, look-only check. Catch hidden passwords,
          open data, and missing protections before your visitors do.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="#scanner"
            className="inline-flex cursor-pointer items-center justify-center gap-2 border-2 border-[#39ff14] bg-[#39ff14] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-black shadow-[0_0_24px_rgba(57,255,20,0.5)] transition-all hover:bg-black hover:text-[#39ff14] hover:shadow-[0_0_32px_rgba(57,255,20,0.85)]"
          >
            Check My Website
          </a>
          <a
            href="#features"
            className="inline-flex cursor-pointer items-center justify-center border border-[#39ff14]/75 bg-black/70 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#39ff14] transition-all hover:bg-[#39ff14] hover:text-black hover:shadow-[0_0_24px_rgba(57,255,20,0.65)]"
          >
            See What We Check
          </a>
        </div>
      </div>
    </section>
  );
}
