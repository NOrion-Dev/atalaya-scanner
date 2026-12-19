import type { Finding } from '../api/types';

export const SEVERITY_ORDER = ['critical', 'high', 'medium', 'low', 'info'] as const;
export type KnownSeverity = (typeof SEVERITY_ORDER)[number];

const KNOWN_DISPLAY_KEYS = new Set([
  'id',
  'title',
  'name',
  'type',
  'category',
  'severity',
  'description',
  'explanation',
  'message',
  'fix',
  'suggested_fix',
  'remediation',
  'recommendation',
]);

function firstNonEmptyString(values: readonly unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

export function getFindingTitle(finding: Finding): string {
  return (
    firstNonEmptyString([finding.title, finding.name, finding.type, finding.category]) ??
    'Security finding'
  );
}

export function getFindingType(finding: Finding): string | undefined {
  return firstNonEmptyString([finding.type, finding.category]);
}

export function formatLabel(raw: string): string {
  return raw
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getFindingExplanation(finding: Finding): string | undefined {
  return firstNonEmptyString([
    finding.explanation,
    finding.description,
    finding.message,
  ]);
}

export function getFindingFix(finding: Finding): string | undefined {
  return firstNonEmptyString([
    finding.suggested_fix,
    finding.fix,
    finding.remediation,
    finding.recommendation,
  ]);
}

export function normalizeSeverity(severity: unknown): string | undefined {
  if (typeof severity !== 'string') return undefined;
  const cleaned = severity.trim().toLowerCase();
  return cleaned.length > 0 ? cleaned : undefined;
}

export function getSeverityRank(severity: string | undefined): number {
  if (!severity) return SEVERITY_ORDER.length + 1;
  const index = SEVERITY_ORDER.indexOf(severity as KnownSeverity);
  return index === -1 ? SEVERITY_ORDER.length : index;
}

export function getExtraFields(finding: Finding): Array<{ key: string; value: string }> {
  const entries: Array<{ key: string; value: string }> = [];
  for (const [key, value] of Object.entries(finding)) {
    if (KNOWN_DISPLAY_KEYS.has(key) || value === undefined || value === null) {
      continue;
    }
    if (typeof value === 'string') {
      if (value.trim().length > 0) entries.push({ key, value: value.trim() });
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      entries.push({ key, value: String(value) });
    } else {
      try {
        entries.push({ key, value: JSON.stringify(value) });
      } catch {
        entries.push({ key, value: '[unserializable value]' });
      }
    }
  }
  return entries;
}

export interface FindingGroup {
  key: string;
  label: string;
  mode: 'severity' | 'type';
  items: Finding[];
}

export function groupFindings(findings: readonly Finding[]): FindingGroup[] {
  if (findings.length === 0) return [];

  const hasAnySeverity = findings.some(
    (finding) => normalizeSeverity(finding.severity) !== undefined,
  );

  if (hasAnySeverity) {
    const map = new Map<string, Finding[]>();
    for (const finding of findings) {
      const severity = normalizeSeverity(finding.severity) ?? 'unspecified';
      const list = map.get(severity) ?? [];
      list.push(finding);
      map.set(severity, list);
    }

    return Array.from(map.entries())
      .sort(([a], [b]) => {
        if (a === 'unspecified') return 1;
        if (b === 'unspecified') return -1;
        const diff = getSeverityRank(a) - getSeverityRank(b);
        return diff !== 0 ? diff : a.localeCompare(b);
      })
      .map(([key, items]) => ({
        key,
        label: key === 'unspecified' ? 'Unspecified severity' : `${formatLabel(key)} severity`,
        mode: 'severity' as const,
        items,
      }));
  }

  const map = new Map<string, Finding[]>();
  for (const finding of findings) {
    const rawType = getFindingType(finding) ?? 'other';
    const key = rawType.toLowerCase();
    const list = map.get(key) ?? [];
    list.push(finding);
    map.set(key, list);
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, items]) => ({
      key,
      label: key === 'other' ? 'General findings' : formatLabel(key),
      mode: 'type' as const,
      items,
    }));
}

export function validateHttpUrl(rawInput: string): { valid: true; url: string } | { valid: false; error: string } {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a website URL to scan.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      error: 'Enter a complete URL starting with http:// or https:// (for example, https://example.com).',
    };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return {
      valid: false,
      error: 'Only http:// and https:// URLs are supported.',
    };
  }

  if (!parsed.hostname) {
    return { valid: false, error: 'The URL must include a valid domain name.' };
  }

  return { valid: true, url: parsed.toString() };
}
