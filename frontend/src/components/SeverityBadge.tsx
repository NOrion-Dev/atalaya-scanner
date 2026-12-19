import { formatLabel, normalizeSeverity } from '../utils/findings';

interface SeverityBadgeProps {
  severity: string | undefined;
}

const SEVERITY_STYLES: Record<string, string> = {
  critical:
    'border-[#ff006e] bg-[#ff006e]/20 text-[#ff8ac0] shadow-[0_0_10px_rgba(255,0,110,0.35)]',
  high:
    'border-[#ff10f0] bg-[#ff10f0]/15 text-[#ff9bf8] shadow-[0_0_10px_rgba(255,16,240,0.28)]',
  medium:
    'border-[#ffd700] bg-[#ffd700]/15 text-[#ffe866] shadow-[0_0_10px_rgba(255,215,0,0.25)]',
  low:
    'border-[#0080ff] bg-[#0080ff]/20 text-[#7cc0ff] shadow-[0_0_10px_rgba(0,128,255,0.28)]',
  info:
    'border-[#00ffff] bg-[#00ffff]/15 text-[#8affff] shadow-[0_0_10px_rgba(0,255,255,0.22)]',
};

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const normalized = normalizeSeverity(severity);
  if (!normalized) return null;

  const classes =
    SEVERITY_STYLES[normalized] ?? 'border-[#c0c0c0]/50 bg-[#1a1a2e] text-[#c0c0c0]';

  return (
    <span
      className={`inline-flex items-center border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] ${classes}`}
    >
      {formatLabel(normalized)}
    </span>
  );
}
