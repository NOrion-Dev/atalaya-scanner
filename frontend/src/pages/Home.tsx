import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { scanUrl } from '../api/scan';
import { Features } from '../components/Features';
import { FinalCta } from '../components/FinalCta';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ResultsList } from '../components/ResultsList';
import { UrlForm } from '../components/UrlForm';

export function Home() {
  const [lastScannedUrl, setLastScannedUrl] = useState<string | null>(null);

  const scanMutation = useMutation({
    mutationFn: (url: string) => scanUrl(url),
    retry: false,
  });

  const handleScan = (url: string) => {
    setLastScannedUrl(url);
    scanMutation.mutate(url);
  };

  const handleRetry = () => {
    if (!lastScannedUrl) return;
    scanMutation.mutate(lastScannedUrl);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Hero />

        <section
          id="scanner"
          className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-14 sm:px-6 sm:py-16"
        >
          <UrlForm isScanning={scanMutation.isPending} onSubmit={handleScan} />

          <ResultsList
            isLoading={scanMutation.isPending}
            error={scanMutation.error}
            data={scanMutation.data}
            lastScannedUrl={lastScannedUrl}
            onRetry={handleRetry}
          />
        </section>

        <Features />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
