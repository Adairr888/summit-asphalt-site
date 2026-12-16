// Summit Asphalt site worker.
// Serves the static Astro build and handles POST /api/lead from the quiz and contact form.
// Each lead is emailed (Resend) and, if Trello secrets are set, added as a Trello card.

const MAX_FIELD = 2000;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // One address for Google: send www.summit-asphalt.com to summit-asphalt.com (same path and query).
    if (url.hostname === 'www.summit-asphalt.com') {
      url.hostname = 'summit-asphalt.com';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/lead') {
      if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405);
      return handleLead(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

async function handleLead(request, env) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Bad request' }, 400);
  }
  if (!data || typeof data !== 'object') return json({ ok: false, error: 'Bad request' }, 400);

  // Honeypot: real people never fill this hidden field.
  if (data.company_website) return json({ ok: true });

  const lead = {};
  for (const [k, v] of Object.entries(data)) {
    if (k === 'company_website') continue;
    const val = Array.isArray(v) ? v.join(', ') : String(v ?? '');
    lead[clean(k).slice(0, 60)] = clean(val).slice(0, MAX_FIELD);
  }

  const missing = ['firstName', 'lastName', 'email', 'phone'].filter((k) => !lead[k]);
  if (missing.length) return json({ ok: false, error: 'Please fill in your name, email and phone.' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const source = lead.source === 'quiz' ? 'Quiz' : 'Contact form';
  const name = `${lead.firstName} ${lead.lastName}`.trim();
  const subject = `New ${source} lead: ${name}${lead.location ? ' – ' + lead.location : ''}`;
  const body = formatLead(lead);

  const results = await Promise.allSettled([sendEmail(env, subject, body, lead.email), sendTrello(env, subject, body)]);
  const emailOk = results[0].status === 'fulfilled' && results[0].value;
  const trelloOk = results[1].status === 'fulfilled' && results[1].value;
  results.forEach((r) => r.status === 'rejected' && console.error(r.reason));

  if (!emailOk && !trelloOk) {
    return json({ ok: false, error: 'We could not send your request. Please call 541-246-0739.' }, 502);
  }
  return json({ ok: true });
}

async function sendEmail(env, subject, text, replyTo) {
  if (!env.RESEND_API_KEY || !env.LEAD_TO_EMAIL) return false;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_FROM_EMAIL || 'Summit Asphalt Website <onboarding@resend.dev>',
      to: env.LEAD_TO_EMAIL.split(',').map((s) => s.trim()),
      reply_to: replyTo,
      subject,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return true;
}

async function sendTrello(env, name, desc) {
  if (!env.TRELLO_KEY || !env.TRELLO_TOKEN || !env.TRELLO_LIST_ID) return false;
  const params = new URLSearchParams({
    idList: env.TRELLO_LIST_ID,
    key: env.TRELLO_KEY,
    token: env.TRELLO_TOKEN,
    name: name.slice(0, 250),
    desc: desc.slice(0, 15000),
    pos: 'top',
  });
  const res = await fetch(`https://api.trello.com/1/cards?${params}`, { method: 'POST' });
  if (!res.ok) throw new Error(`Trello ${res.status}: ${await res.text()}`);
  return true;
}

const LABELS = {
  source: 'Source',
  firstName: 'First name',
  lastName: 'Last name',
  email: 'Email',
  phone: 'Phone',
  location: 'Property address / location',
  propertyType: 'Property type',
  service: 'Service needed',
  details: 'Details',
  timeline: 'Timeline',
  budget: 'Budget',
  heardFrom: 'Heard about us from',
  recommendation: 'Quiz recommendation',
  page: 'Page',
};

function formatLead(lead) {
  const lines = [];
  for (const [k, v] of Object.entries(lead)) {
    if (!v) continue;
    const label = LABELS[k] || k.replace(/^q_/, 'Quiz – ').replace(/([A-Z])/g, ' $1');
    lines.push(`${label}: ${v}`);
  }
  lines.push('', `Received: ${new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })} (Pacific)`);
  return lines.join('\n');
}

function clean(s) {
  return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
