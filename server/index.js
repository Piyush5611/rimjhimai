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

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
        <h2 style="color: #071430; margin-top: 0;">${subject}</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          ${fullName ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Name:</strong></td><td>${fullName}</td></tr>` : ''}
          ${phoneNumber ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Phone:</strong></td><td>${phoneNumber}</td></tr>` : ''}
          ${workEmail ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Email:</strong></td><td>${workEmail}</td></tr>` : ''}
          ${company ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Company:</strong></td><td>${company}</td></tr>` : ''}
          ${requirements ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Message / Requirements:</strong></td><td>${requirements}</td></tr>` : ''}
          ${sourceCta ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Source:</strong></td><td>${sourceCta}</td></tr>` : ''}
        </table>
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
