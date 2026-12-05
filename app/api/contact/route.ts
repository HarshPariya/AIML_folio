import { NextResponse } from 'next/server';
import { siteConfig } from '@/lib/site';

export const runtime = 'edge';

interface Payload {
  name?: string;
  email?: string;
  company?: string;
  role?: string;
  message?: string;
}

const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>';

function isValid(p: Payload) {
  return (
    typeof p.name === 'string' &&
    p.name.trim().length >= 2 &&
    typeof p.email === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email) &&
    typeof p.message === 'string' &&
    p.message.trim().length >= 10
  );
}

async function sendViaResend(
  apiKey: string,
  from: string,
  to: string,
  payload: Required<Pick<Payload, 'name' | 'email' | 'message'>> & Pick<Payload, 'company' | 'role'>
) {
  const { name, email, company, role, message } = payload;
  const text = [
    `New portfolio contact / hire message`,
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    role ? `Role / Opportunity: ${role}` : null,
    ``,
    `Message:`,
    message,
  ]
    .filter((v): v is string => v !== null)
    .join('\n');

  return fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio Inquiry from ${name}${company ? ` (${company})` : ''}`,
      text,
      html: `
        <h2>New portfolio inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
        ${role ? `<p><strong>Role / Opportunity:</strong> ${escapeHtml(role)}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
      `,
    }),
  });
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  if (!isValid(body)) {
    return NextResponse.json({ ok: false, error: 'Validation failed' }, { status: 422 });
  }

  const name = body.name!.trim();
  const email = body.email!.trim();
  const company = body.company?.trim();
  const role = body.role?.trim();
  const message = body.message!.trim();
  const toEmail = process.env.CONTACT_TO ?? siteConfig.email;
  const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim();

  if (!RESEND_API_KEY) {
    console.error('[contact] RESEND_API_KEY is not configured');
    return NextResponse.json(
      { ok: false, error: 'Email service unavailable' },
      { status: 503 }
    );
  }

  const primaryFrom = process.env.CONTACT_FROM?.trim() || DEFAULT_FROM;
  try {
    let res = await sendViaResend(RESEND_API_KEY, primaryFrom, toEmail, {
      name,
      email,
      company,
      role,
      message,
    });

    // Fallback to verified Resend onboarding sender if custom CONTACT_FROM domain isn't verified yet.
    if (!res.ok && primaryFrom !== DEFAULT_FROM && (res.status === 403 || res.status === 422)) {
      res = await sendViaResend(RESEND_API_KEY, DEFAULT_FROM, toEmail, {
        name,
        email,
        company,
        role,
        message,
      });
    }

    if (!res.ok) {
      throw new Error(`Resend HTTP ${res.status}: ${await res.text()}`);
    }
  } catch (err) {
    console.error('Contact email failed:', err);
    return NextResponse.json({ ok: false, error: 'Delivery failed' }, { status: 502 });
  }

  return NextResponse.json({ ok: true, to: toEmail });
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
