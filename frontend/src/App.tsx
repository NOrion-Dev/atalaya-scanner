import { useEffect, useState } from 'react';
import { Home } from './pages/Home';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfUse } from './pages/TermsOfUse';

type PageRoute = 'home' | 'privacy' | 'terms';

function resolveRoute(hash: string): PageRoute {
  if (hash === '#/privacy') return 'privacy';
  if (hash === '#/terms') return 'terms';
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(() => resolveRoute(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => {
      const nextHash = window.location.hash;
      const nextRoute = resolveRoute(nextHash);
      setRoute(nextRoute);

      if (nextRoute === 'privacy') {
        document.title = 'Privacy Policy — Atalaya Scanner';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (nextRoute === 'terms') {
        document.title = 'Terms of Use — Atalaya Scanner';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.title = 'Atalaya Scanner — Retro-Futuristic Read-Only Web Security Watchtower';
        const sectionId = nextHash.startsWith('#') && !nextHash.startsWith('#/')
          ? nextHash.slice(1)
          : '';
        if (sectionId) {
          window.requestAnimationFrame(() => {
            const target = document.getElementById(sectionId);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (route === 'privacy') {
    return <PrivacyPolicy />;
  }

  if (route === 'terms') {
    return <TermsOfUse />;
  }

  return <Home />;
}
