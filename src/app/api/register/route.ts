import { NextResponse, type NextRequest } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Field whitelists keep arbitrary payloads out of the handler. */
const ALLOWED: Record<string, string[]> = {
  exhibit: ['company', 'contact', 'jobTitle', 'email', 'phone', 'sector', 'boothSize', 'message'],
  visitor: ['name', 'company', 'jobTitle', 'email', 'phone', 'category'],
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const MAX_LENGTH = 2000;
// Strips control characters (including newlines) from free-text input.
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/g;

function sanitise(value: unknown, max = 300): string {
  if (typeof value !== 'string') return '';
  const cleaned = value.replace(CONTROL_CHARS, ' ').trim().slice(0, max);
  return cleaned;
}

/**
 * Registration endpoint.
 *
 * Right now it validates and logs the submission, which is all that is needed
 * to bring the forms online. To connect a real backend, replace the `console.log`
 * block below with your provider — e.g. Resend / Postmark / SendGrid, a HubSpot
 * or Salesforce webhook, or a Google Apps Script / Sheets endpoint.
 */
export async function POST(request: NextRequest) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object') {
    return NextResponse.json({ ok: false, error: 'invalid_payload' }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const type = body.type === 'visitor' ? 'visitor' : body.type === 'exhibit' ? 'exhibit' : null;

  if (!type) {
    return NextResponse.json({ ok: false, error: 'invalid_type' }, { status: 400 });
  }

  const rawData = (body.data ?? {}) as Record<string, unknown>;
  const submission: Record<string, string> = {};

  for (const field of ALLOWED[type]) {
    submission[field] = sanitise(rawData[field], field === 'message' ? MAX_LENGTH : 300);
  }

  const email = submission.email ?? '';
  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'invalid_email' }, { status: 400 });
  }

  const record = {
    type,
    locale: sanitise(body.locale, 8),
    submittedAt: typeof body.submittedAt === 'string' ? body.submittedAt : new Date().toISOString(),
    receivedAt: new Date().toISOString(),
    data: submission,
    meta: {
      userAgent: request.headers.get('user-agent')?.slice(0, 300) ?? '',
      referer: request.headers.get('referer')?.slice(0, 300) ?? '',
    },
  };

  // Honeypot: bots fill hidden fields; pretend success, drop silently.
  if ((submission.company ?? '').toLowerCase() === 'http://') {
    return NextResponse.json({ ok: true });
  }

  const delivered = await notifyByEmail(record);
  if (delivered === 'failed') {
    return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 502 });
  }
  if (delivered === 'not_configured') {
    // The submission is only in the server log. Set RESEND_API_KEY and
    // REGISTER_NOTIFY_EMAIL in Vercel so every inquiry reaches an inbox.
    console.error('[registration] email delivery is not configured; submission kept in log only');
  }
  console.log('[registration]', JSON.stringify(record));

  return NextResponse.json({ ok: true, id: `reg_${Date.now().toString(36)}` }, { status: 201 });
}

type DeliveryResult = 'sent' | 'failed' | 'not_configured';

const LABELS: Record<string, string> = {
  company: 'Company',
  contact: 'Contact person',
  name: 'Name',
  jobTitle: 'Job title',
  email: 'Email',
  phone: 'Phone',
  sector: 'Sector',
  boothSize: 'Booth size',
  category: 'Category',
  message: 'Message',
};

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Sends the inquiry to the team inbox through Resend (plain HTTPS, no extra package). */
async function notifyByEmail(record: {
  type: string;
  locale: string;
  receivedAt: string;
  data: Record<string, string>;
}): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.REGISTER_NOTIFY_EMAIL;
  if (!apiKey || !to) return 'not_configured';

  const from = process.env.REGISTER_FROM_EMAIL || 'Makkah Forum <onboarding@resend.dev>';
  const kind = record.type === 'exhibit' ? 'Exhibitor / sponsor inquiry' : 'Visitor registration';
  const rows = Object.entries(record.data)
    .filter(([, value]) => value)
    .map(
      ([key, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#555">${escapeHtml(LABELS[key] ?? key)}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`,
    )
    .join('');
  const replyTo = record.data.email && EMAIL_RE.test(record.data.email) ? record.data.email : undefined;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((item) => item.trim()).filter(Boolean),
        reply_to: replyTo,
        subject: `${kind} - ${record.data.company || record.data.name || 'new'}`,
        html: `<div style="font-family:Arial,sans-serif"><h2>${kind}</h2><p>Language: ${escapeHtml(record.locale)} | Received: ${escapeHtml(record.receivedAt)}</p><table>${rows}</table></div>`,
      }),
    });
    return response.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}

export async function GET() {
  return NextResponse.json(
    { ok: true, message: 'Registration endpoint is ready. POST an exhibit or visitor payload.' },
    { status: 200 },
  );
}