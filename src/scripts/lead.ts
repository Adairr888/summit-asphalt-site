// Sends a lead to the site's /api/lead endpoint (handled by worker/index.js).
export async function sendLead(payload: Record<string, unknown>): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, page: location.pathname }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true };
    return { ok: false, error: data.error || 'Something went wrong. Please call 541-246-0739.' };
  } catch {
    return { ok: false, error: 'Connection problem. Please try again or call 541-246-0739.' };
  }
}

export function formToObject(form: HTMLFormElement): Record<string, string> {
  const out: Record<string, string> = {};
  new FormData(form).forEach((v, k) => {
    out[k] = typeof v === 'string' ? v.trim() : '';
  });
  return out;
}
