const FEATURES = [
  {
    id: 'keys',
    tag: 'CHECK // 01',
    title: 'Hidden Passwords Left in Public',
    description:
      'Sometimes secret API keys accidentally end up in your website’s public code. We help you spot them before someone else does.',
    accent: 'cyan' as const,
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="7.5" cy="15.5" r="5.5" />
        <path d="m21 2-9.6 9.6" />
        <path d="m15.5 7.5 3 3L22 7l-3-3" />
      </svg>
    ),
  },
  {
    id: 'supabase',
    tag: 'CHECK // 02',
    title: 'Unlocked Database Tables',
    description:
      'We check if your Supabase database lets anyone read your data without logging in — and explain how to lock it down simply.',
    accent: 'pink' as const,
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  {
    id: 'headers',
    tag: 'CHECK // 03',
    title: 'Missing Browser Protections',
    description:
      'Websites can tell browsers to add extra safety shields (security headers). We check which ones are missing and how to turn them on.',
    accent: 'blue' as const,
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const ACCENT_STYLES = {
  cyan: {
    border: 'border-[#00ffff]/45 hover:border-[#00ffff]',
    iconBox: 'border-[#00ffff]/60 text-[#00ffff] shadow-[0_0_16px_rgba(0,255,255,0.28)]',
    tag: 'text-[#00ffff]',
  },
  pink: {
    border: 'border-[#ff006e]/45 hover:border-[#ff006e]',
    iconBox: 'border-[#ff006e]/60 text-[#ff10f0] shadow-[0_0_16px_rgba(255,0,110,0.28)]',
    tag: 'text-[#ff10f0]',
  },
  blue: {
    border: 'border-[#0080ff]/45 hover:border-[#0080ff]',
    iconBox: 'border-[#0080ff]/60 text-[#66b3ff] shadow-[0_0_16px_rgba(0,128,255,0.28)]',
    tag: 'text-[#66b3ff]',
  },
};

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-t border-[#00ffff]/20 bg-[#05050d]/85 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#ff10f0]">
            Simple Safety Checks
          </p>
          <h2
            id="features-heading"
            className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-[#00ffff] neon-glow-cyan sm:text-3xl"
          >
            What We Look For
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#c0c0c0]">
            Made for anyone building websites fast with AI tools. No security degree needed —
            just clear answers you can act on.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const style = ACCENT_STYLES[feature.accent];
            return (
              <article
                key={feature.id}
                className={`border bg-black/85 p-6 transition-all hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(0,255,255,0.16)] ${style.border}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center border bg-[#1a1a2e]/80 ${style.iconBox}`}
                  >
                    {feature.icon}
                  </div>
                  <span className={`text-[10px] font-bold tracking-[0.2em] ${style.tag}`}>
                    {feature.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-wide text-slate-100">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#c0c0c0]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
