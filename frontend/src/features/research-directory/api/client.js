const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

function buildUrl(path, params = {}) {
  const url = new URL(`${API_BASE}${path}`, window.location.origin);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      url.searchParams.set(key, String(value).trim());
    }
  });
  return API_BASE ? url.toString() : `${url.pathname}${url.search}`;
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json', ...(options.headers || {}) },
    ...options,
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      payload?.error ||
      payload?.message ||
      `Request failed with status ${response.status}`;
    throw new Error(message);
  }
  return payload;
}

export function fetchFilterOptions(signal, { refresh = false } = {}) {
  return requestJson(
    buildUrl('/api/research-directory/filters', refresh ? { refresh: 'true' } : {}),
    { signal }
  );
}

export function fetchResearchers(params = {}, signal) {
  return requestJson(buildUrl('/api/research-directory/researchers', params), { signal });
}

export function refreshDatasetCache() {
  return requestJson(buildUrl('/api/research-directory/cache/refresh'), { method: 'POST' });
}

