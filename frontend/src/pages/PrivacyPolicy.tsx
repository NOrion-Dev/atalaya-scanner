import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

const SECTIONS = [
  {
    id: 'overview',
    title: '1. The short version',
    body: [
      'Atalaya Scanner is an early project that helps you check your own website for common safety mistakes.',
      'We keep things simple and private: you do not need to create an account, we do not show ads, and we do not track you across the web.',
    ],
  },
  {
    id: 'data-we-process',
    title: '2. What happens when you check a website',
    body: [
      'When you paste a website link and tick the permission box, your browser sends that link to our scanner server so it can run the check.',
      'We do not ask for your name, email, or password. Please never paste a link that contains private passwords or secret login codes.',
    ],
  },
  {
    id: 'storage-and-cookies',
    title: '3. Cookies and saved data',
    body: [
      'This website does not use tracking cookies or store personal profiles about you. Your scan results only stay on your screen until you refresh or close the tab.',
    ],
  },
  {
    id: 'backend-and-logs',
    title: '4. Server records',
    body: [
      'If you run Atalaya Scanner on your own computer or your own server, all records stay completely on your machine.',
      'On a shared server, basic records (like the time a check ran and which website link was checked) should only be kept as long as needed to keep the tool running safely.',
    ],
  },
  {
    id: 'third-party-sites',
    title: '5. Websites you check',
    body: [
      'Atalaya Scanner only looks at information that is already public on the website link you enter. It does not try to download private user accounts or files.',
      'Always make sure you own the website or have permission from the owner before running a check.',
    ],
  },
  {
    id: 'changes',
    title: '6. Updates and questions',
    body: [
      'Since Atalaya Scanner is still being built, we may update this page as we add new features. Any changes will show up right here.',
      'If you have questions about privacy, you can reach the project team through our code repository.',
    ],
  },
];

export function PrivacyPolicy() {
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
              Plain-English Guide
            </p>
            <h1 className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-[#00ffff] neon-glow-cyan sm:text-4xl">
              Privacy Policy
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
