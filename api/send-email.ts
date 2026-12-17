import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

interface EmailRequestPayload {
  type: 'inquiry' | 'reservation';
  referenceId?: string;
  carName: string;
  carVin?: string;
  customerName: string;
  email: string;
  phone?: string;
  inquiryType?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  paymentType?: string;
  paymentMethod?: string;
  totalPaidEur?: number;
  city?: string;
  country?: string;
  homeDeliverySelected?: boolean;
}

type VercelRequest = IncomingMessage & {
  body?: unknown;
  method?: string;
  headers: IncomingMessage['headers'];
};

type VercelResponse = ServerResponse & {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
};

const EMAIL_REGEX = /^[^\s@<>()[\]\\.,;:\s@"]+@[^\s@<>()[\]\\.,;:\s@"]+\.[^\s@<>()[\]\\.,;:\s@"]+$/;

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return Promise.resolve(JSON.parse(req.body));
    }
    return Promise.resolve(req.body);
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const maxBytes = 16 * 1024;

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });

    req.on('error', reject);
  });
}

function sendJson(res: VercelResponse, statusCode: number, data: unknown) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(data);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { ok: false, message: 'Method not allowed' });
  }

  const smtpUser = (process.env.EMAIL_SERVER_USER || process.env.ZOHO_SMTP_USER)?.trim();
  const smtpPass = (process.env.EMAIL_SERVER_PASSWORD || process.env.ZOHO_SMTP_PASS)?.trim();
  if (!smtpUser || !smtpPass) {
    return sendJson(res, 503, {
      ok: false,
      configured: false,
      message: 'Zoho Mail SMTP environment variables are not configured.',
    });
  }

  let body: Partial<EmailRequestPayload>;
  try {
    body = (await readJsonBody(req)) as Partial<EmailRequestPayload>;
  } catch {
    return sendJson(res, 400, { ok: false, message: 'Invalid request payload.' });
  }

  const type = body.type;
  const carName = typeof body.carName === 'string' ? body.carName.trim().slice(0, 160) : '';
  const customerName = typeof body.customerName === 'string' ? body.customerName.trim().slice(0, 120) : '';
  const rawEmail = typeof body.email === 'string' ? sanitizeHeaderValue(body.email).slice(0, 160) : '';

  if ((type !== 'inquiry' && type !== 'reservation') || !carName || !customerName || !EMAIL_REGEX.test(rawEmail)) {
    return sendJson(res, 400, { ok: false, message: 'Missing or invalid required fields.' });
  }

  const smtpHost = (process.env.EMAIL_SERVER_HOST || process.env.ZOHO_SMTP_HOST)?.trim() || 'smtp.zoho.com';
  const smtpPort = Number(process.env.EMAIL_SERVER_PORT || process.env.ZOHO_SMTP_PORT || 465);
  const smtpSecure = process.env.ZOHO_SMTP_SECURE ? process.env.ZOHO_SMTP_SECURE === 'true' : smtpPort === 465;
  const fromEmail = (process.env.EMAIL_FROM || process.env.ZOHO_FROM_EMAIL)?.trim() || smtpUser;
  const fromName = sanitizeHeaderValue(process.env.ZOHO_FROM_NAME?.trim() || 'Global Auto Drive');
  const toEmail = (process.env.EMAIL_TO || process.env.ZOHO_TO_EMAIL)?.trim() || smtpUser;
  const siteUrl = process.env.APP_URL?.trim() || 'https://www.rs4cars.com';

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number.isFinite(smtpPort) ? smtpPort : 465,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subjectPrefix = type === 'reservation' ? 'New Vehicle Reservation' : 'New Dealer Inquiry';
  const safeSubject = sanitizeHeaderValue(`${subjectPrefix}: ${carName} (${body.referenceId || 'rs4cars.com'})`);

  const htmlLines = [
    `<h2 style="margin:0 0 12px;color:#111827;">${escapeHtml(subjectPrefix)} — Global Auto Drive</h2>`,
    `<p style="margin:0 0 16px;color:#4b5563;">Submitted via ${escapeHtml(siteUrl)}</p>`,
    `<table style="border-collapse:collapse;width:100%;max-width:600px;font-family:sans-serif;font-size:14px;">`,
    `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Reference</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.referenceId || 'N/A')}</td></tr>`,
    `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Vehicle</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(carName)}</td></tr>`,
    body.carVin ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">VIN</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.carVin)}</td></tr>` : '',
    `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Customer</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(customerName)}</td></tr>`,
    `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Email</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(rawEmail)}</td></tr>`,
    body.phone ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Phone</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.phone)}</td></tr>` : '',
    body.inquiryType ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Inquiry Type</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.inquiryType)}</td></tr>` : '',
    body.preferredDate ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Preferred Slot</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.preferredDate)} ${escapeHtml(body.preferredTime || '')}</td></tr>` : '',
    body.paymentType ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Payment Type</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.paymentType)} (${escapeHtml(body.paymentMethod || '')})</td></tr>` : '',
    typeof body.totalPaidEur === 'number' ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Amount Authorized</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">€${escapeHtml(body.totalPaidEur)}</td></tr>` : '',
    body.city || body.country ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Location</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.city || '')}, ${escapeHtml(body.country || '')}</td></tr>` : '',
    body.message ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Message</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.message)}</td></tr>` : '',
    `</table>`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: toEmail,
      replyTo: rawEmail,
      subject: safeSubject,
      html: htmlLines,
    });

    return sendJson(res, 200, { ok: true });
  } catch {
    return sendJson(res, 502, { ok: false, message: 'Failed to send email via Zoho Mail SMTP.' });
  }
}
