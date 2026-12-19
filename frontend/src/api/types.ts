/**
 * Matches backend/app/main.py `ScanRequest`:
 *   class ScanRequest(BaseModel):
 *       url: HttpUrl
 */
export interface ScanRequest {
  url: string;
}

/**
 * Matches the current placeholder value in backend/app/main.py ("not_implemented")
 * while accepting any status string the backend introduces later.
 */
export type ScanStatus =
  | 'not_implemented'
  | 'ok'
  | 'completed'
  | 'done'
  | 'warning'
  | 'error'
  | (string & {});

export type Severity =
  | 'critical'
  | 'high'
  | 'medium'
  | 'low'
  | 'info'
  | (string & {});

/**
 * Flexible finding shape.
 * NOTE: backend/app/scanners/__init__.py is currently empty, so no finding schema
 * exists in the backend yet. Known common keys are typed as optional, and any
 * extra fields are captured as `unknown` so the UI can render them safely.
 */
export interface Finding {
  id?: string;
  title?: string;
  name?: string;
  type?: string;
  category?: string;
  severity?: Severity;
  description?: string;
  explanation?: string;
  message?: string;
  fix?: string;
  suggested_fix?: string;
  remediation?: string;
  recommendation?: string;
  location?: string;
  evidence?: string;
  [key: string]: unknown;
}

/**
 * Matches backend/app/main.py `POST /scan` response:
 *   return {"url": str(request.url), "status": "not_implemented", "findings": []}
 */
export interface ScanResponse {
  url: string;
  status: ScanStatus;
  findings: Finding[];
}

export type ScanErrorKind =
  | 'config'
  | 'validation'
  | 'timeout'
  | 'network'
  | 'http'
  | 'invalid_response';

export class ScanApiError extends Error {
  readonly kind: ScanErrorKind;
  readonly statusCode?: number;
  readonly hint?: string;

  constructor(
    message: string,
    kind: ScanErrorKind,
    options?: { statusCode?: number; hint?: string },
  ) {
    super(message);
    this.name = 'ScanApiError';
    this.kind = kind;
    this.statusCode = options?.statusCode;
    this.hint = options?.hint;
  }
}
