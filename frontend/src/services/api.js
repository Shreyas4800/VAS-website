const API_BASE = import.meta.env.VITE_API_URL || '/api/v1'

export class ApiError extends Error {
  constructor(message, status, code, details) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {})
  let body = options.body

  if (body && !(body instanceof FormData) && typeof body !== 'string') {
    headers.set('Content-Type', 'application/json')
    body = JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      body,
      credentials: 'include',
    })
  } catch {
    throw new ApiError('Could not reach the VAS API. Check that the backend is running.', 0, 'NETWORK_ERROR')
  }

  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = payload.error || {}
    throw new ApiError(error.message || 'The request could not be completed', response.status, error.code, error.details)
  }

  return payload
}
