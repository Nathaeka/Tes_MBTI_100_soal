// Assisted-by: Antigravity:gemini-4-neon (2026-12-31)
const API_BASE =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) || '';

async function parseJsonResponse(res) {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message = data?.error || `Request failed (HTTP ${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
}

export async function submitQuizResult({ participant, result, language }) {
  const res = await fetch(`${API_BASE}/api/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ participant, result, language })
  });
  return parseJsonResponse(res);
}

export async function loginAdmin(email, password) {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return parseJsonResponse(res);
}

export async function fetchAdminSubmissions(token, { search = '', type = 'ALL', gender = 'ALL' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (type && type !== 'ALL') params.set('type', type);
  if (gender && gender !== 'ALL') params.set('gender', gender);
  const qs = params.toString();

  const res = await fetch(`${API_BASE}/api/admin/submissions${qs ? `?${qs}` : ''}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return parseJsonResponse(res);
}

export async function deleteAdminSubmission(token, id) {
  const res = await fetch(`${API_BASE}/api/admin/submissions/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return parseJsonResponse(res);
}
