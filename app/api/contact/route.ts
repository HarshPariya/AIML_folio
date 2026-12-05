import { NextResponse } from 'next/server';
import { siteConfig } from '@/lib/site';

export const runtime = 'nodejs';

interface Payload {
  name?: string;
  email?: string;
  company?: string;
  role?: string;
  message?: string;
}

const DEFAULT_FROM_ADDR = 'onboarding@resend.dev';

function isValid(p: Payload) {
  return (
    typeof p.name === 'string' &&
    p.name.trim().length >= 2 &&
    typeof p.email === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim()) &&
    typeof p.message === 'string' &&
    p.message.trim().length >= 5
  );
}

function extractEmailAddress(value: string | undefined): string {
  if (!value) return DEFAULT_FROM_ADDR;
  const match = value.match(/<([^>]+)>/);
  const addr = (match ? match[1] : value).trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr) ? addr : DEFAULT_FROM_ADDR;
}

function buildFromHeader(senderName: string, fromAddress: string): string {
  const safeName =
    senderName.replace(/["<>@\r\n;,]/g, ' ').replace(/\s+/g, ' ').trim() ||
    'Portfolio Visitor';
  return `${safeName} via Portfolio <${fromAddress}>`;
}

async function sendViaResend(
  apiKey: string,
  fromAddress: string,
  to: string,
  payload: Required<Pick<Payload, 'name' | 'email' | 'message'>> &
    Pick<Payload, 'company' | 'role'>
) {
  const { name, email, company, role, message } = payload;
  const text = [
    `New portfolio contact / hire inquiry`,
    `----------------------------------`,
    `From: ${name} <${email}>`,
    company ? `Company: ${company}` : null,
    role ? `Role / Opportunity: ${role}` : null,
    `Reply-To: ${email}`,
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
      from: buildFromHeader(name, fromAddress),
      to: [to],
      reply_to: email,
      subject: `Portfolio Inquiry from ${name}${company ? ` (${company})` : ''} <${email}>`,
      text,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e4e4e7; border-radius: 10px;">
          <h2 style="margin: 0 0 14px; color: #0059B3;">New Hire / Contact Message</h2>
          <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 6px 0;"><strong>Sender Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          ${company ? `<p style="margin: 6px 0;"><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
          ${role ? `<p style="margin: 6px 0;"><strong>Role / Opportunity:</strong> ${escapeHtml(role)}</p>` : ''}
          <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
          <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
        </div>
      `,
    }),
  });
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload' }, { status: 400 });
  }

  if (!isValid(body)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please provide your name, a valid email address, and a message (5+ chars).',
      },
      { status: 422 }
    );
  }

  const name = body.name!.trim();
  const email = body.email!.trim();
  const company = body.company?.trim();
  const role = body.role?.trim();
  const message = body.message!.trim();
  const toEmail = process.env.CONTACT_TO?.trim() || siteConfig.email;
  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (!resendKey) {
    console.error('[contact] RESEND_API_KEY is not configured');
    return NextResponse.json(
      { ok: false, error: 'Email relay not configured' },
      { status: 503 }
    );
  }

  const primaryAddr = extractEmailAddress(process.env.CONTACT_FROM);
  try {
    let res = await sendViaResend(resendKey, primaryAddr, toEmail, {
      name,
      email,
      company,
      role,
      message,
    });

    if (!res.ok && primaryAddr !== DEFAULT_FROM_ADDR && (res.status === 403 || res.status === 422)) {
      res = await sendViaResend(resendKey, DEFAULT_FROM_ADDR, toEmail, {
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

  return NextResponse.json({ ok: true, to: toEmail, from: email });
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
