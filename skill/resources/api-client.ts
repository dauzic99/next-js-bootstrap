// ============================================
// Client-side API helper
// ============================================
// All API calls from client components go through
// the Next.js proxy at /api/proxy/... which adds
// auth token + apikey headers automatically.
// ============================================

export interface FetchOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined>;
}

export interface FetchResult<T = unknown> {
  ok: boolean;
  status: number;
  data: T;
  aborted?: boolean;
}

/**
 * Fetch through the API proxy.
 *
 * @example
 * // GET request
 * const { data } = await api('/resource/list');
 *
 * // POST request
 * const { data } = await api('/resource/create', {
 *   method: 'POST',
 *   body: { name: 'New Item' },
 * });
 *
 * // With query params
 * const { data } = await api('/resource/search', {
 *   params: { page: 1, per_page: 10, search: 'test' },
 * });
 */
export async function api<T = unknown>(
  endpoint: string,
  options?: FetchOptions,
): Promise<FetchResult<T>> {
  const { body, params, headers, ...rest } = options ?? {};

  // Build query string from params
  let qs = '';
  if (params) {
    const filtered = Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== '')
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`);
    if (filtered.length > 0) qs = '?' + filtered.join('&');
  }

  const url = `/api/proxy${endpoint}${qs}`;

  try {
    const res = await fetch(url, {
      ...rest,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    const data = (await res.json().catch(() => ({}))) as T;

    // If 401, redirect to login page or custom unauthorized route
    if (res.status === 401) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }

    return { ok: res.ok, status: res.status, data };
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { ok: false, status: 0, data: { message: 'Request aborted' } as T, aborted: true };
    }
    return {
      ok: false,
      status: 0,
      data: { message: 'Network error' } as T,
    };
  }
}

/**
 * Upload files through the API proxy using FormData (multipart/form-data).
 */
export async function apiUpload<T = unknown>(
  endpoint: string,
  formData: FormData,
  options?: { method?: string; params?: Record<string, string | number | boolean | undefined> },
): Promise<FetchResult<T>> {
  const { method = 'POST', params } = options ?? {};

  let qs = '';
  if (params) {
    const filtered = Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== '')
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`);
    if (filtered.length > 0) qs = '?' + filtered.join('&');
  }

  const url = `/api/proxy${endpoint}${qs}`;

  try {
    const res = await fetch(url, {
      method,
      body: formData,
      // Do NOT set Content-Type — browser auto-sets multipart boundary
    });

    const data = (await res.json().catch(() => ({}))) as T;

    if (res.status === 401) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }

    return { ok: res.ok, status: res.status, data };
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { ok: false, status: 0, data: { message: 'Request aborted' } as T, aborted: true };
    }
    return {
      ok: false,
      status: 0,
      data: { message: 'Network error' } as T,
    };
  }
}
