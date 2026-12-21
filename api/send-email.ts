import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer, { type SendMailOptions } from 'nodemailer';

interface EmailRequestPayload {
  type: 'inquiry' | 'reservation';
  referenceId?: string;
  carName: string;
  carVin?: string;
  carPriceEur?: number;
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
  streetAddress?: string;
  postalCode?: string;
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

async function sendWithZohoTransport(
  primaryHost: string,
  primaryPort: number,
  primarySecure: boolean,
  smtpUser: string,
  smtpPass: string,
  mailOptions: SendMailOptions
): Promise<{ hostUsed: string; portUsed: number }> {
  const attempts: Array<{ host: string; port: number; secure: boolean }> = [
    { host: primaryHost, port: primaryPort, secure: primarySecure },
  ];

  // Auto-fallback between Zoho Global (.com) and Zoho Europe (.eu) in case region differs
  if (primaryHost === 'smtp.zoho.com') {
    attempts.push({ host: 'smtp.zoho.eu', port: 465, secure: true });
    attempts.push({ host: 'smtp.zoho.com', port: 587, secure: false });
  } else if (primaryHost === 'smtp.zoho.eu') {
    attempts.push({ host: 'smtp.zoho.com', port: 465, secure: true });
    attempts.push({ host: 'smtp.zoho.eu', port: 587, secure: false });
  }

  let lastError: unknown;
  for (const attempt of attempts) {
    try {
      const transporter = nodemailer.createTransport({
        host: attempt.host,
        port: attempt.port,
        secure: attempt.secure,
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail(mailOptions);
      return { hostUsed: attempt.host, portUsed: attempt.port };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError;
}

function readEnv(...keys: string[]): string {
  for (const key of keys) {
    const raw = process.env[key];
    if (typeof raw === 'string') {
      const cleaned = raw.trim().replace(/^["']|["']$/g, '').trim();
      if (cleaned.length > 0) return cleaned;
    }
  }
  return '';
}

function isPlaceholderValue(value: string): boolean {
  return /^<.*>$/.test(value) || /your[-_\s]?(new[-_\s]?)?(zoho|app|email)[-_a-z\s]*password/i.test(value);
}

function resolveSmtpConfig() {
  const smtpUser = readEnv('EMAIL_SERVER_USER', 'ZOHO_SMTP_USER', 'SMTP_USER', 'ZOHO_USER', 'ZOHO_EMAIL');
  const smtpPass = readEnv(
    'EMAIL_SERVER_PASSWORD',
    'ZOHO_SMTP_PASS',
    'ZOHO_SMTP_PASSWORD',
    'SMTP_PASS',
    'SMTP_PASSWORD',
    'ZOHO_PASS',
    'ZOHO_PASSWORD'
  );
  const smtpHost = readEnv('EMAIL_SERVER_HOST', 'ZOHO_SMTP_HOST', 'SMTP_HOST') || 'smtp.zoho.com';
  const parsedPort = Number(readEnv('EMAIL_SERVER_PORT', 'ZOHO_SMTP_PORT', 'SMTP_PORT') || 465);
  const smtpPort = Number.isFinite(parsedPort) ? parsedPort : 465;
  const secureRaw = readEnv('ZOHO_SMTP_SECURE', 'EMAIL_SERVER_SECURE', 'SMTP_SECURE');
  const smtpSecure = secureRaw ? secureRaw === 'true' : smtpPort === 465;
  const fromEmail = readEnv('EMAIL_FROM', 'ZOHO_FROM_EMAIL', 'SMTP_FROM') || smtpUser;
  const fromName = sanitizeHeaderValue(readEnv('ZOHO_FROM_NAME', 'EMAIL_FROM_NAME') || 'Global Auto Drive');
  const toEmail = readEnv('EMAIL_TO', 'ZOHO_TO_EMAIL', 'SALES_EMAIL') || smtpUser;
  const siteUrl = readEnv('APP_URL', 'VITE_SITE_URL') || 'https://www.rs4cars.com';

  const missing: string[] = [];
  if (!smtpUser) missing.push('EMAIL_SERVER_USER');
  if (!smtpPass) missing.push('EMAIL_SERVER_PASSWORD');
  const placeholderPassword = Boolean(smtpPass && isPlaceholderValue(smtpPass));

  return {
    smtpUser,
    smtpPass,
    smtpHost,
    smtpPort,
    smtpSecure,
    fromEmail,
    fromName,
    toEmail,
    siteUrl,
    missing,
    placeholderPassword,
    configured: missing.length === 0 && !placeholderPassword,
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const config = resolveSmtpConfig();

  // Safe health check returning only boolean status and missing variable names (never secrets)
  if (req.method === 'GET') {
    return sendJson(res, 200, {
      ok: config.configured,
      configured: config.configured,
      missing: config.missing,
      placeholderPassword: config.placeholderPassword,
      host: config.smtpHost,
      port: config.smtpPort,
      hasFromEmail: Boolean(config.fromEmail),
      hasToEmail: Boolean(config.toEmail),
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return sendJson(res, 405, { ok: false, message: 'Method not allowed' });
  }

  if (config.missing.length > 0) {
    return sendJson(res, 503, {
      ok: false,
      configured: false,
      missing: config.missing,
      message: `Missing server environment variable(s): ${config.missing.join(', ')}. Add them in Vercel Project Settings → Environment Variables (Production & Preview) and redeploy, or in AI Studio Settings → Secrets to test in preview.`,
    });
  }

  if (config.placeholderPassword) {
    return sendJson(res, 503, {
      ok: false,
      configured: false,
      placeholderPassword: true,
      message: 'EMAIL_SERVER_PASSWORD is still set to a placeholder value. Replace it with your generated Zoho App-Specific Password and redeploy.',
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
    return sendJson(res, 400, { ok: false, message: 'Missing or invalid required fields (name, email, or vehicle).' });
  }

  const { smtpHost, smtpPort, smtpSecure, smtpUser, smtpPass, fromEmail, fromName, toEmail, siteUrl } = config;

  const subjectPrefix = type === 'reservation' ? 'New Vehicle Order / Reservation' : 'New Dealer Inquiry';
  const safeSubject = sanitizeHeaderValue(`${subjectPrefix}: ${carName} (${body.referenceId || 'rs4cars.com'})`);

  const locationSummary = [body.streetAddress, body.postalCode, body.city, body.country]
    .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    .join(', ');

  const htmlLines = [
    `<h2 style="margin:0 0 12px;color:#111827;">${escapeHtml(subjectPrefix)} — Global Auto Drive</h2>`,
    `<p style="margin:0 0 16px;color:#4b5563;">Submitted via ${escapeHtml(siteUrl)}</p>`,
    `<table style="border-collapse:collapse;width:100%;max-width:600px;font-family:sans-serif;font-size:14px;">`,
    `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Reference</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.referenceId || 'N/A')}</td></tr>`,
    `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Vehicle</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(carName)}</td></tr>`,
    body.carVin ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">VIN</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.carVin)}</td></tr>` : '',
    typeof body.carPriceEur === 'number' ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Vehicle Price</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">€${escapeHtml(body.carPriceEur.toLocaleString('nl-NL'))}</td></tr>` : '',
    `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Customer</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(customerName)}</td></tr>`,
    `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Email</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(rawEmail)}</td></tr>`,
    body.phone ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Phone / WhatsApp</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.phone)}</td></tr>` : '',
    body.inquiryType ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Inquiry Type</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.inquiryType)}</td></tr>` : '',
    body.preferredDate ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Preferred Slot</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.preferredDate)} ${escapeHtml(body.preferredTime || '')}</td></tr>` : '',
    body.paymentType ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Order Option</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.paymentType)} (${escapeHtml(body.paymentMethod || '')})</td></tr>` : '',
    typeof body.totalPaidEur === 'number' ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Due Today</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">€${escapeHtml(body.totalPaidEur)}</td></tr>` : '',
    typeof body.homeDeliverySelected === 'boolean' ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Doorstep EU Delivery</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${body.homeDeliverySelected ? 'Yes (+€490 Enclosed Transport)' : 'Collection / Standard'}</td></tr>` : '',
    locationSummary ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Location</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(locationSummary)}</td></tr>` : '',
    body.message ? `<tr><td style="padding:6px 8px;border:1px solid #e5e7eb;font-weight:bold;">Notes</td><td style="padding:6px 8px;border:1px solid #e5e7eb;">${escapeHtml(body.message)}</td></tr>` : '',
    `</table>`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const { hostUsed, portUsed } = await sendWithZohoTransport(
      smtpHost,
      smtpPort,
      smtpSecure,
      smtpUser,
      smtpPass,
      {
        from: `"${fromName}" <${fromEmail}>`,
        to: toEmail,
        replyTo: rawEmail,
        subject: safeSubject,
        html: htmlLines,
      }
    );

    // Send confirmation receipt to customer as well (best-effort)
    let customerNotified = false;
    if (rawEmail.toLowerCase() !== toEmail.toLowerCase()) {
      try {
        await sendWithZohoTransport(hostUsed, portUsed, portUsed === 465, smtpUser, smtpPass, {
          from: `"${fromName}" <${fromEmail}>`,
          to: rawEmail,
          replyTo: toEmail,
          subject: sanitizeHeaderValue(`Confirmation (${body.referenceId || 'Global Auto Drive'}): ${carName}`),
          html: `
            <h2 style="margin:0 0 12px;color:#111827;">We Received Your Request — Global Auto Drive</h2>
            <p style="margin:0 0 12px;color:#374151;">Hello ${escapeHtml(customerName)},</p>
            <p style="margin:0 0 16px;color:#374151;">Thank you for contacting Global Auto Drive (${escapeHtml(siteUrl)}). Our Amsterdam & European Sales Desk has received your request for <strong>${escapeHtml(carName)}</strong> (Reference: <strong>${escapeHtml(body.referenceId || 'Pending')}</strong>) and will reach out within 2 business hours.</p>
            ${htmlLines}
          `,
        });
        customerNotified = true;
      } catch {
        customerNotified = false;
      }
    }

    return sendJson(res, 200, {
      ok: true,
      hostUsed,
      sellerNotified: true,
      customerNotified,
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    const isAuthError = /535|auth|credentials|login/i.test(errorMessage);
    console.error('[Zoho SMTP Error]', errorMessage);

    return sendJson(res, 502, {
      ok: false,
      message: isAuthError
        ? 'Zoho Mail rejected SMTP login (535). Verify EMAIL_SERVER_USER, a valid Zoho App Password in EMAIL_SERVER_PASSWORD, and Zoho region (.com vs .eu).'
        : 'Could not reach Zoho Mail SMTP server. Check Vercel logs and SMTP settings.',
    });
  }
}
