import type { Finding } from '../api/types';
import {
  formatLabel,
  getExtraFields,
  getFindingExplanation,
  getFindingFix,
  getFindingTitle,
  getFindingType,
} from '../utils/findings';
import { SeverityBadge } from './SeverityBadge';

interface FindingCardProps {
  finding: Finding;
}

export function FindingCard({ finding }: FindingCardProps) {
  const title = getFindingTitle(finding);
  const type = getFindingType(finding);
  const explanation = getFindingExplanation(finding);
  const fix = getFindingFix(finding);
  const extraFields = getExtraFields(finding);

  return (
    <article className="border border-[#0080ff]/45 bg-black/80 p-5 shadow-[0_0_18px_rgba(0,128,255,0.12)] transition-all hover:border-[#00ffff]/80 hover:shadow-[0_0_24px_rgba(0,255,255,0.2)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h4 className="text-base font-bold tracking-wide text-[#00ffff]">{title}</h4>
          {type && (
            <p className="mt-1.5 inline-block border border-[#5d34d0]/70 bg-[#1a1a2e] px-2 py-0.5 text-[11px] uppercase tracking-[0.14em] text-[#c0c0c0]">
              {formatLabel(type)}
            </p>
          )}
        </div>
        <SeverityBadge severity={finding.severity} />
      </div>

      {explanation && (
        <p className="mt-3 text-sm leading-relaxed text-[#c0c0c0]">{explanation}</p>
      )}

      {fix && (
        <div className="mt-4 border-l-2 border-[#00ffff] bg-[#00ffff]/8 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#00ffff]">
            Suggested Fix
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-200">{fix}</p>
        </div>
      )}

      {extraFields.length > 0 && (
        <dl className="mt-4 grid gap-2 border border-[#1a1a2e] bg-[#070712] p-3 text-xs sm:grid-cols-2">
          {extraFields.map((field) => (
            <div key={field.key} className="min-w-0">
              <dt className="uppercase tracking-[0.12em] text-[#ff10f0]">
                {formatLabel(field.key)}
              </dt>
              <dd className="mt-0.5 break-words text-[#c0c0c0]">{field.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}
