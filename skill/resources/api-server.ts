// ============================================
// Server-side API client
// ============================================

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.example.com';
const API_KEY = process.env.API_KEY || '';

export interface ApiClientOptions {
  /** Override the bearer token (e.g. during login before session exists) */
  token?: string;
  /** Request timeout in ms (default: 15000) */
  timeout?: number;
  /** Additional headers */
  headers?: Record<string, string>;
  /** Skip setting Content-Type (for FormData — let fetch auto-set with boundary) */
  skipContentType?: boolean;
}

export interface ApiResult<T = unknown> {
  ok: boolean;
  status: number;
  data: T;
}

/**
 * Make an authenticated request to the backend API from Server Components or Actions.
 *
 * Usage:
 * ```ts
 * const result = await apiFetch('/api/resource', { method: 'GET' });
 * ```
 */
export async function apiFetch<T = unknown>(
  endpoint: string,
  init?: RequestInit & ApiClientOptions,
): Promise<ApiResult<T>> {
  const { token: overrideToken, timeout = 15000, headers: extraHeaders, skipContentType = false, ...fetchInit } = init ?? {};

  // Retrieve token if cookie session exists
  // const token = overrideToken ?? (await getSessionToken());
  const token = overrideToken || ''; 

  const url = `${API_BASE_URL}${endpoint}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const defaultHeaders: Record<string, string> = {
      Accept: 'application/json',
      apikey: API_KEY,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(extraHeaders as Record<string, string> | undefined),
    };
    if (!skipContentType) {
      defaultHeaders['Content-Type'] = 'application/json';
    }

    const res = await fetch(url, {
      ...fetchInit,
      signal: controller.signal,
      headers: defaultHeaders,
    });

    const data = (await res.json().catch(() => ({}))) as T;

    return {
      ok: res.ok,
      status: res.status,
      data,
    };
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return {
        ok: false,
        status: 408,
        data: { message: 'Request timeout' } as T,
      };
    }
    return {
      ok: false,
      status: 500,
      data: { message: (err as Error).message || 'Network error' } as T,
    };
  } finally {
    clearTimeout(timer);
  }
}
