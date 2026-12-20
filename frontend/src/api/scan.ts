import { ScanApiError, type Finding, type ScanResponse } from './types';

const DEFAULT_TIMEOUT_MS = 60_000;

function getApiBaseUrl(): string {
  const raw = import.meta.env.VITE_API_URL?.trim();
  if (!raw) {
    throw new ScanApiError(
      'API base URL is not configured.',
      'config',
      {
        hint: 'Copy frontend/.env.example to frontend/.env and set VITE_API_URL=http://localhost:8000, then restart the dev server.',
      },
    );
  }
  return raw.replace(/\/+$/, '');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFinding(value: unknown): value is Finding {
  return isRecord(value);
}

function parseScanResponse(data: unknown): ScanResponse {
  if (
    !isRecord(data) ||
    typeof data.url !== 'string' ||
    typeof data.status !== 'string' ||
    !Array.isArray(data.findings) ||
    !data.findings.every(isFinding)
  ) {
    throw new ScanApiError(
      'The backend returned an unexpected response format.',
      'invalid_response',
      {
        hint: 'Expected JSON with { url: string, status: string, findings: object[] }.',
      },
    );
  }

  return {
    url: data.url,
    status: data.status,
    findings: data.findings,
  };
}

function extractFastApiDetail(body: unknown): string | null {
  if (!isRecord(body)) return null;
  const detail = body.detail;
  if (typeof detail === 'string' && detail.trim()) return detail;
  if (Array.isArray(detail) && detail.length > 0) {
    const first = detail[0];
    if (isRecord(first) && typeof first.msg === 'string') {
      return first.msg;
    }
  }
  return null;
}

export async function scanUrl(
  url: string,
  options?: { timeoutMs?: number },
): Promise<ScanResponse> {
  const baseUrl = getApiBaseUrl();
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${baseUrl}/scan`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ url }),
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');
    const body: unknown = isJson ? await response.json().catch(() => null) : null;

    if (!response.ok) {
      const detail = extractFastApiDetail(body);
      if (response.status === 422) {
        throw new ScanApiError(
          detail ?? 'The URL was rejected by the backend validator.',
          'validation',
          {
            statusCode: 422,
            hint: 'Make sure the URL starts with http:// or https:// and has a valid domain.',
          },
        );
      }

      throw new ScanApiError(
        detail ?? `Scan failed with HTTP ${response.status} ${response.statusText}.`,
        'http',
        {
          statusCode: response.status,
          hint:
            response.status >= 500
              ? 'Check the backend terminal logs for details and try again.'
              : 'Verify the request and backend endpoint configuration.',
        },
      );
    }

    return parseScanResponse(body);
  } catch (error) {
    if (error instanceof ScanApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ScanApiError(
        'The scan timed out before the server responded.',
        'timeout',
        {
          hint: 'The target site may be slow to respond. Please try again in a moment.',
        },
      );
    }

    if (error instanceof TypeError) {
      throw new ScanApiError(
        'Could not reach the Atalaya Scanner backend.',
        'network',
        {
          hint: `Check that the backend is running at ${baseUrl} and that CORS allows requests from ${window.location.origin}.`,
        },
      );
    }

    throw new ScanApiError(
      'An unexpected error occurred while running the scan.',
      'network',
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}
