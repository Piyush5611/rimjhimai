require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/lead', async (req, res) => {
  try {
    const {
      type = 'demo',
      fullName = '',
      phoneNumber = '',
      workEmail = '',
      company = '',
      requirements = '',
      sourceCta = '',
    } = req.body || {};

    if (type === 'newsletter') {
      if (!workEmail) {
        return res.status(400).json({ error: 'Email is required.' });
      }
    } else if (!fullName || !phoneNumber) {
      return res.status(400).json({ error: 'Name and phone number are required.' });
    }

    const subject =
      type === 'newsletter'
        ? `New Newsletter Subscriber: ${workEmail}`
        : type === 'contact'
        ? `New Contact Inquiry from ${fullName}`
        : `New Demo Request: ${fullName} (${company || 'N/A'})`;

    const badgeLabel =
      type === 'newsletter'
        ? 'Newsletter Subscriber'
        : type === 'contact'
        ? 'Contact Inquiry'
        : type === 'partner'
        ? 'Partner Application'
        : 'Demo Request';

    const cleanPhone = (phoneNumber || '').replace(/[^+\d]/g, '');
    const waDigits = cleanPhone.replace(/^\+/, '');

    const html = `
      <div style="background-color: #f1f5f9; padding: 28px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;">
        <div style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 30px rgba(7, 20, 48, 0.08);">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #071430 0%, #0057FF 100%); padding: 26px 28px; color: #ffffff;">
            <div style="display: inline-block; background-color: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.28); border-radius: 999px; padding: 4px 12px; font-size: 11px; font-weight: 600; letter-spacing: 0.04em; margin-bottom: 10px;">
              Rimjhim AI • ${badgeLabel}
            </div>
            <h2 style="margin: 0; font-size: 20px; font-weight: 700; line-height: 1.3; color: #ffffff;">
              ${subject}
            </h2>
          </div>

          <!-- Body -->
          <div style="padding: 24px 28px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              ${fullName ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; width: 140px;"><strong>Name</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 600;">${fullName}</td></tr>` : ''}
              ${phoneNumber ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;"><strong>Phone</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;"><a href="tel:${cleanPhone}" style="color: #0057FF; text-decoration: none; font-weight: 600;">${phoneNumber}</a></td></tr>` : ''}
              ${workEmail ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;"><strong>Email</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${workEmail}" style="color: #0057FF; text-decoration: none;">${workEmail}</a></td></tr>` : ''}
              ${company ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;"><strong>Company</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${company}</td></tr>` : ''}
              ${requirements ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; vertical-align: top;"><strong>Message</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #334155; line-height: 1.5;">${requirements}</td></tr>` : ''}
              ${sourceCta ? `<tr><td style="padding: 10px 0; color: #64748b;"><strong>Source</strong></td><td style="padding: 10px 0; color: #64748b; font-size: 12.5px;">${sourceCta}</td></tr>` : ''}
            </table>

            ${waDigits ? `
            <div style="margin-top: 22px;">
              <a href="https://wa.me/${waDigits}" style="display: inline-block; background-color: #25D366; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-size: 13px; font-weight: 600; margin-right: 10px;">
                Chat on WhatsApp
              </a>
              <a href="tel:${cleanPhone}" style="display: inline-block; background-color: #071430; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-size: 13px; font-weight: 600;">
                Call Lead
              </a>
            </div>
            ` : ''}
          </div>

          <!-- Footer -->
          <div style="background-color: #f8fafc; padding: 14px 28px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8;">
            Sent from Rimjhim AI Website (rimjhimai.kalaakchar.in)
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Rimjhim AI Website" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      replyTo: workEmail || undefined,
      subject,
      html,
    });

    res.json({ ok: true });
  } catch (err) {
    console.error('Mail send error:', err);
    res.status(500).json({ error: 'Failed to send email.' });
  }
});

app.listen(PORT, () => {
  console.log(`Rimjhim mail server running on port ${PORT}`);
});
