import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

const SECTIONS = [
  {
    id: 'acceptance',
    title: '1. Agreeing to these rules',
    body: [
      'When you use Atalaya Scanner, you agree to follow these simple rules. If you do not agree with them, please do not use the tool.',
    ],
  },
  {
    id: 'authorized-use',
    title: '2. Only check websites you are allowed to test',
    body: [
      'You may only paste links for websites that you own or have clear permission from the owner to check. That is why we ask you to tick the permission box before every scan.',
      'Checking someone else’s website without permission is not allowed and may break the law. You are responsible for only testing sites you are allowed to check.',
    ],
  },
  {
    id: 'passive-scope',
    title: '3. Look only — never attack',
    body: [
      'Atalaya Scanner is made to safely look at public pages for common mistakes, like hidden passwords left in public code, unlocked databases, or missing safety settings.',
      'Do not use this tool to overload a website, guess passwords, or try to break into any system.',
    ],
  },
  {
    id: 'prototype-disclaimer',
    title: '4. Early version — no guarantees',
    body: [
      'Atalaya Scanner is still an early prototype, provided "as is." A clean report does not guarantee that a website has zero security problems.',
      'Sometimes the tool might miss an issue or flag something that is actually fine. Always double-check important findings before making big changes.',
    ],
  },
  {
    id: 'liability',
    title: '5. Responsibility',
    body: [
      'The creators of Atalaya Scanner are not responsible for any damage or problems caused by how you use this tool or act on its reports.',
    ],
  },
  {
    id: 'license',
    title: '6. Open-source license',
    body: [
      'Atalaya Scanner is shared openly under the MIT License. You can read the full license in the LICENSE file in the project folder.',
    ],
  },
];

export function TermsOfUse() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8">
          <a
            href="#/"
            className="inline-flex cursor-pointer items-center gap-2 border border-[#39ff14]/75 bg-black px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#39ff14] transition-all hover:bg-[#39ff14] hover:text-black hover:shadow-[0_0_18px_rgba(57,255,20,0.6)]"
          >
            &larr; Back to Scanner
          </a>
        </div>

        <article className="neon-border-cyan bg-[#0a0a18]/90 p-6 sm:p-10">
          <header className="border-b border-[#00ffff]/25 pb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#ff10f0]">
              Plain-English Rules
            </p>
            <h1 className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-[#00ffff] neon-glow-cyan sm:text-4xl">
              Terms of Use
            </h1>
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#ffd700]">
              Last updated: December 19, 2026
            </p>
          </header>

          <div className="mt-8 space-y-8">
            {SECTIONS.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2
                  id={section.id}
                  className="text-base font-bold uppercase tracking-[0.1em] text-[#39ff14] sm:text-lg"
                >
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#c0c0c0]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
