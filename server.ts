import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface StoredInquiry extends ContactPayload {
  id: string;
  submittedAt: string;
  deliveredVia: 'email' | 'local-store';
}

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

async function saveInquiryLocally(inquiry: StoredInquiry): Promise<void> {
  const dataDir = path.resolve(__dirname, 'data');
  await fs.promises.mkdir(dataDir, { recursive: true });
  const targetFile = path.resolve(dataDir, 'inquiries.json');

  if (!targetFile.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }

  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.promises.readFile(targetFile, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.unshift(inquiry);
  const trimmed = existing.slice(0, 200);
  await fs.promises.writeFile(targetFile, JSON.stringify(trimmed, null, 2), 'utf-8');
}

async function sendViaResend(payload: ContactPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey || !recipient) {
    return false;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [recipient],
      reply_to: payload.email,
      subject: `[Portfolio Inquiry] ${payload.subject}`,
      text: [
        `New inquiry from Dipu Mazumdar Portfolio`,
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Subject: ${payload.subject}`,
        '',
        'Message:',
        payload.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Email provider responded with ${response.status}: ${errText}`);
  }

  return true;
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const name = sanitizeText(req.body?.name, 100);
    const email = sanitizeText(req.body?.email, 160);
    const subject = sanitizeText(req.body?.subject, 150);
    const message = sanitizeText(req.body?.message, 3000);

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (subject.length < 2) {
      res.status(400).json({ ok: false, error: 'Please include a short subject for your inquiry.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ ok: false, error: 'Please write a message of at least 10 characters.' });
      return;
    }

    try {
      let sentEmail = false;
      try {
        sentEmail = await sendViaResend({ name, email, subject, message });
      } catch (emailErr) {
        console.error('External email forwarding failed, falling back to local storage:', emailErr);
      }

      const deliveredVia: 'email' | 'local-store' = sentEmail ? 'email' : 'local-store';
      const inquiry: StoredInquiry = {
        id: `inq_${Date.now()}`,
        name,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString(),
        deliveredVia,
      };

      await saveInquiryLocally(inquiry);

      res.status(200).json({
        ok: true,
        deliveredVia,
        message: sentEmail
          ? 'Thank you for reaching out. Your message has been sent directly.'
          : 'Thank you for reaching out. Your inquiry has been received and recorded by the server.',
      });
    } catch (err) {
      console.error('Failed to process contact submission:', err);
      res.status(500).json({
        ok: false,
        error: 'Unable to process your inquiry right now. Please try again shortly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
