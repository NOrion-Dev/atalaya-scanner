import { useState, type FormEvent } from 'react';
import { validateHttpUrl } from '../utils/findings';

interface UrlFormProps {
  isScanning: boolean;
  onSubmit: (url: string) => void;
}

export function UrlForm({ isScanning, onSubmit }: UrlFormProps) {
  const [urlInput, setUrlInput] = useState('');
  const [hasPermission, setHasPermission] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasPermission || isScanning) return;

    const result = validateHttpUrl(urlInput);
    if (!result.valid) {
      setValidationError(result.error);
      return;
    }

    setValidationError(null);
    onSubmit(result.url);
  };

  return (
    <section
      aria-labelledby="scan-form-heading"
      className="neon-border-cyan relative overflow-hidden bg-[#0a0a18]/90 p-5 sm:p-8"
    >
      {/* Terminal top bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#00ffff]/25 pb-3 text-[11px] tracking-[0.18em]">
        <div className="flex items-center gap-2 text-[#00ffff]">
          <span className="h-2.5 w-2.5 bg-[#ff006e] shadow-[0_0_8px_#ff006e]" />
          <span className="h-2.5 w-2.5 bg-[#ffd700] shadow-[0_0_8px_#ffd700]" />
          <span className="h-2.5 w-2.5 bg-[#00ffff] shadow-[0_0_8px_#00ffff]" />
          <span className="ml-2 font-bold">TERMINAL // POST /scan</span>
        </div>
        <span className="text-[#c0c0c0]/80">STATUS: READY</span>
      </div>

      <div className="mb-5">
        <h2
          id="scan-form-heading"
          className="text-xl font-bold uppercase tracking-[0.1em] text-[#00ffff] neon-glow-cyan sm:text-2xl"
        >
          Check your website
        </h2>
        <p className="mt-1.5 text-sm text-[#c0c0c0]">
          Paste your website address (starting with <span className="text-[#ffd700]">http://</span>{' '}
          or <span className="text-[#ffd700]">https://</span>). We will check if secret keys
          are visible, if your database is open to strangers, or if basic safety settings are missing.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="target-url"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#ff10f0]"
          >
            &gt; Target Website URL
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="target-url"
              name="url"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="https://example.com"
              value={urlInput}
              disabled={isScanning}
              onChange={(event) => {
                setUrlInput(event.target.value);
                if (validationError) setValidationError(null);
              }}
              aria-invalid={validationError !== null}
              aria-describedby={validationError ? 'url-error' : 'url-help'}
              className="w-full border border-[#0080ff]/60 bg-black px-4 py-3.5 text-sm text-[#00ffff] placeholder-[#0080ff]/55 shadow-[inset_0_0_12px_rgba(0,128,255,0.18)] transition-all focus:border-[#00ffff] focus:outline-none focus:shadow-[0_0_18px_rgba(0,255,255,0.45),inset_0_0_12px_rgba(0,255,255,0.12)] disabled:cursor-not-allowed disabled:opacity-55 sm:text-base"
            />
            <button
              type="submit"
              disabled={!hasPermission || isScanning}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border-2 border-[#39ff14] bg-[#39ff14] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-black shadow-[0_0_20px_rgba(57,255,20,0.5)] transition-all hover:bg-black hover:text-[#39ff14] hover:shadow-[0_0_28px_rgba(57,255,20,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ffff] disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-900 disabled:text-slate-500 disabled:shadow-none sm:min-w-[160px]"
            >
              {isScanning ? (
                <>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-90"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v3.5a4.5 4.5 0 00-4.5 4.5H4z"
                    />
                  </svg>
                  Scanning
                </>
              ) : (
                <>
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
                  Scan
                </>
              )}
            </button>
          </div>

          {validationError ? (
            <p
              id="url-error"
              role="alert"
              className="mt-2.5 border-l-2 border-[#ff006e] bg-[#ff006e]/10 px-3 py-1.5 text-xs text-[#ff7ab8]"
            >
              [ERROR] {validationError}
            </p>
          ) : (
            <p id="url-help" className="mt-2 text-xs text-[#c0c0c0]/75">
              We only look at public pages. Nothing on your site is changed or broken.
            </p>
          )}
        </div>

        <label
          htmlFor="permission-checkbox"
          className="flex cursor-pointer items-start gap-3 border border-[#5d34d0]/60 bg-black/70 p-3.5 text-xs text-[#c0c0c0] transition-all hover:border-[#00ffff]/70 hover:text-white sm:text-sm"
        >
          <input
            id="permission-checkbox"
            type="checkbox"
            checked={hasPermission}
            disabled={isScanning}
            onChange={(event) => setHasPermission(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#00ffff] focus:ring-2 focus:ring-[#00ffff] disabled:cursor-not-allowed"
          />
          <span>I own this site or have permission to test it.</span>
        </label>
      </form>
    </section>
  );
}
