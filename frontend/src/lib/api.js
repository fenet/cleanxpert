export function getApiBaseUrl() {
  const fromEnv = import.meta?.env?.VITE_API_BASE_URL;
  if (fromEnv && typeof fromEnv === 'string' && fromEnv.trim().length > 0) {
    return fromEnv.replace(/\/$/, '');
  }
  // If no env is set: use localhost in dev, same-origin in prod
  const isDev = Boolean(import.meta?.env?.DEV);
  if (isDev) {
    return 'http://localhost:5000';
  }
  // Local preview/build should still target local backend by default
  if (typeof window !== 'undefined' && window.location?.hostname) {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return 'http://localhost:5000';
    }
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

export async function apiFetch(path, options = {}) {
  const base = getApiBaseUrl();
  const url = path.startsWith('http') ? path : `${base}${path.startsWith('/') ? '' : '/'}${path}`;
  const isDev = Boolean(import.meta?.env?.DEV);
  const localBase = 'http://localhost:5000';
  const localUrl = path.startsWith('http') ? path : `${localBase}${path.startsWith('/') ? '' : '/'}${path}`;
  const shouldTryLocalFallback = isDev && !path.startsWith('http') && base !== localBase;
  const headers = new Headers(options.headers || {});
  try {
    const storedToken = localStorage.getItem('token');
    if (storedToken && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${storedToken}`);
    }
  } catch {
    // ignore storage errors
  }

  try {
    const response = await fetch(url, { ...options, headers });
    if (shouldTryLocalFallback && !response.ok) {
      return fetch(localUrl, { ...options, headers });
    }
    return response;
  } catch (err) {
    if (shouldTryLocalFallback) {
      return fetch(localUrl, { ...options, headers });
    }
    throw err;
  }
}

export async function parseJsonSafe(response) {
  try {
    const text = await response.text();
    if (!text) return null;
    return JSON.parse(text);
  } catch (_) {
    return null;
  }
}


