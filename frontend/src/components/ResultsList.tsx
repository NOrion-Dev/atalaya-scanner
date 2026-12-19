import { ScanApiError, type ScanResponse } from '../api/types';
import { formatLabel, groupFindings } from '../utils/findings';
import { FindingCard } from './FindingCard';

interface ResultsListProps {
  isLoading: boolean;
  error: Error | null;
  data: ScanResponse | undefined;
  lastScannedUrl: string | null;
  onRetry: () => void;
}

function getStatusBadgeClasses(status: string): string {
  const normalized = status.toLowerCase();
  if (normalized === 'ok' || normalized === 'completed' || normalized === 'done') {
    return 'border-[#00ffff] bg-[#00ffff]/15 text-[#00ffff] shadow-[0_0_12px_rgba(0,255,255,0.28)]';
  }
  if (normalized === 'not_implemented' || normalized === 'pending') {
    return 'border-[#ffd700] bg-[#ffd700]/15 text-[#ffd700] shadow-[0_0_12px_rgba(255,215,0,0.25)]';
  }
  if (normalized === 'error' || normalized === 'failed') {
    return 'border-[#ff006e] bg-[#ff006e]/20 text-[#ff8ac0] shadow-[0_0_12px_rgba(255,0,110,0.3)]';
  }
  return 'border-[#0080ff] bg-[#0080ff]/20 text-[#7cc0ff]';
}

export function ResultsList({
  isLoading,
  error,
  data,
  lastScannedUrl,
  onRetry,
}: ResultsListProps) {
  if (isLoading) {
    return (
      <section
        aria-live="polite"
        aria-busy="true"
        className="neon-border-cyan bg-black/85 p-8 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#00ffff] bg-[#1a1a2e] shadow-[0_0_18px_rgba(0,255,255,0.4)]">
          <svg
            aria-hidden="true"
            className="h-6 w-6 animate-spin text-[#00ffff]"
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
              className="opacity-95"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v3.5a4.5 4.5 0 00-4.5 4.5H4z"
            />
          </svg>
        </div>
        <h3 className="mt-4 text-base font-bold uppercase tracking-[0.16em] text-[#00ffff] neon-glow-cyan">
          Scanning Target...
        </h3>
        <p className="mt-1.5 text-sm text-[#c0c0c0]">
          Checking your website’s public pages and safety settings. This may take a few seconds.
        </p>
        {lastScannedUrl && (
          <p className="mt-3 break-all text-xs text-[#ffd700]">&gt; {lastScannedUrl}</p>
        )}
      </section>
    );
  }

  if (error) {
    const apiError = error instanceof ScanApiError ? error : null;
    return (
      <section
        role="alert"
        aria-live="assertive"
        className="neon-border-pink bg-[#1a0510]/85 p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#ff006e] neon-glow-pink">
              [ERROR] Scan could not be completed
            </h3>
            <p className="mt-2 text-sm text-slate-100">{error.message}</p>
            {apiError?.hint && (
              <p className="mt-2 text-xs leading-relaxed text-[#c0c0c0]">{apiError.hint}</p>
            )}
          </div>
          {lastScannedUrl && (
            <button
              type="button"
              onClick={onRetry}
              className="shrink-0 cursor-pointer self-start border border-[#39ff14] bg-[#39ff14]/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#39ff14] shadow-[0_0_12px_rgba(57,255,20,0.28)] transition-all hover:bg-[#39ff14] hover:text-black hover:shadow-[0_0_20px_rgba(57,255,20,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ffff]"
            >
              Retry
            </button>
          )}
        </div>
      </section>
    );
  }

  if (!data) {
    return null;
  }

  const groups = groupFindings(data.findings);
  const isNotImplemented = data.status.toLowerCase() === 'not_implemented';

  return (
    <section
      aria-live="polite"
      aria-labelledby="results-heading"
      className="space-y-6"
    >
      <div className="neon-border-cyan bg-black/85 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h2
              id="results-heading"
              className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ff10f0]"
            >
              Scan Report Output
            </h2>
            <p className="mt-1.5 break-all text-sm font-bold text-[#00ffff] sm:text-base">
              {data.url}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${getStatusBadgeClasses(data.status)}`}
            >
              Status: {formatLabel(data.status)}
            </span>
            <span className="inline-flex items-center border border-[#5d34d0] bg-[#1a1a2e] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#c0c0c0]">
              {data.findings.length} {data.findings.length === 1 ? 'finding' : 'findings'}
            </span>
          </div>
        </div>

        {isNotImplemented && (
          <div className="mt-4 border-l-2 border-[#ffd700] bg-[#ffd700]/10 p-4 text-xs leading-relaxed text-[#ffe866] sm:text-sm">
            The server received your website link, but the safety checks are not turned on yet
            (status:{' '}
            <code className="border border-[#ffd700]/40 bg-black px-1.5 py-0.5 text-[#ffd700]">
              not_implemented
            </code>
            ). Once the checks are ready, your results will show up here.
          </div>
        )}
      </div>

      {data.findings.length === 0 ? (
        <div className="border border-[#00ffff]/35 bg-[#0a0a18]/80 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#00ffff]/60 bg-black text-[#00ffff] shadow-[0_0_16px_rgba(0,255,255,0.28)]">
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
          </div>
          <h3 className="mt-4 text-base font-bold uppercase tracking-[0.14em] text-[#00ffff]">
            {isNotImplemented ? 'No findings yet' : 'No issues reported'}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-[#c0c0c0]">
            {isNotImplemented
              ? 'When the checks are finished being built, any problems we find will be listed right here.'
              : 'Good news — we did not spot any common security issues on this website.'}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groups.map((group) => (
            <div key={group.key} className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#ff006e]/40 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff10f0]">
                  {group.label}
                </h3>
                <span className="text-xs text-[#c0c0c0]">
                  {group.items.length} {group.items.length === 1 ? 'issue' : 'issues'}
                </span>
              </div>
              <div className="grid gap-3">
                {group.items.map((finding, index) => (
                  <FindingCard
                    key={finding.id ?? `${group.key}-${index}`}
                    finding={finding}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
