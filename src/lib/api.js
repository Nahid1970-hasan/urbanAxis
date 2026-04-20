const BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export function getApiBaseUrl() {
  return BASE_URL
}

export async function apiFetch(path, options = {}) {
  if (!BASE_URL) {
    throw new Error('VITE_API_BASE_URL is not configured')
  }

  const url = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text()

  if (!response.ok) {
    const message =
      (data && typeof data === 'object' && data.message) ||
      `Request failed with status ${response.status}`
    throw new Error(message)
  }

  return data
}

export async function pingApi() {
  if (!BASE_URL) return { ok: false, reason: 'missing-base-url' }

  try {
    const response = await fetch(BASE_URL, { method: 'GET' })
    return { ok: response.ok, status: response.status }
  } catch (error) {
    return { ok: false, reason: 'unreachable', error: error.message }
  }
}
