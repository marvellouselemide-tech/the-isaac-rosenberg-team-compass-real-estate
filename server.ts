import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { validateContactPayload } from './src/utils/contactValidation.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100kb' }));

  app.post('/api/inquiries', async (req, res) => {
    const validation = validateContactPayload(req.body ?? {});
    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        errors: validation.errors,
        message: 'Please correct the highlighted inquiry fields.',
      });
    }

    const referenceId = `IRT-${Date.now().toString(36).toUpperCase()}`;
    const payload = {
      referenceId,
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim(),
      phone: String(req.body.phone).trim(),
      propertyInterest: req.body.propertyInterest
        ? String(req.body.propertyInterest).trim()
        : undefined,
      message: String(req.body.message).trim(),
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
    const supabaseUrl = process.env.SUPABASE_URL?.trim();
    const supabaseKey = process.env.SUPABASE_ANON_KEY?.trim();

    if (webhookUrl) {
      try {
        const upstream = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!upstream.ok) {
          throw new Error(`Webhook responded with ${upstream.status}`);
        }
        return res.status(200).json({
          ok: true,
          persistedExternally: true,
          referenceId,
          message:
            'Thank you. Your inquiry has been transmitted to our advisory desk.',
        });
      } catch (err) {
        console.error('Webhook delivery failed:', err);
        return res.status(502).json({
          ok: false,
          message:
            'Unable to reach the configured inquiry endpoint. Please call +1 (718) 916-1556 directly.',
        });
      }
    }

    if (supabaseUrl && supabaseKey) {
      try {
        const upstream = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({
            reference_id: payload.referenceId,
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            property_interest: payload.propertyInterest ?? null,
            message: payload.message,
            submitted_at: payload.submittedAt,
          }),
        });
        if (!upstream.ok) {
          throw new Error(`Supabase responded with ${upstream.status}`);
        }
        return res.status(200).json({
          ok: true,
          persistedExternally: true,
          referenceId,
          message:
            'Thank you. Your inquiry has been recorded and routed to our team.',
        });
      } catch (err) {
        console.error('Supabase insert failed:', err);
        return res.status(502).json({
          ok: false,
          message:
            'Unable to record inquiry to database. Please call +1 (718) 916-1556 directly.',
        });
      }
    }

    // Honest preview fallback when no external database/webhook is configured
    return res.status(200).json({
      ok: true,
      persistedExternally: false,
      referenceId,
      message:
        'Your inquiry was validated (preview mode: no external database or CRM webhook is currently connected). For immediate assistance, please call +1 (718) 916-1556.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

createServer();
