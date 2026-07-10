const RESEND_API_URL = 'https://api.resend.com/emails';
const TO_EMAIL = 'info@ragasgroups.com';
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Ragas Groups <noreply@ragasgroups.com>';

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { message: 'Method not allowed.' });
  }

  if (!process.env.RESEND_API_KEY) {
    return sendJson(res, 500, { message: 'Email service is not configured.' });
  }

  const { name, email, message } = req.body || {};
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const cleanMessage = String(message || '').trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return sendJson(res, 400, { message: 'Please complete all fields.' });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(cleanEmail)) {
    return sendJson(res, 400, { message: 'Please enter a valid email address.' });
  }

  const html = `
    <h2>New Ragas Groups Website Inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
    <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(cleanMessage).replace(/\n/g, '<br>')}</p>
  `;

  try {
    const resendResponse = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: cleanEmail,
        subject: `New Ragas Groups inquiry from ${cleanName}`,
        html
      })
    });

    const data = await resendResponse.json().catch(() => ({}));

    if (!resendResponse.ok) {
      return sendJson(res, resendResponse.status, {
        message: data.message || 'Unable to send message right now.'
      });
    }

    return sendJson(res, 200, { message: 'Message sent successfully.' });
  } catch (error) {
    return sendJson(res, 500, { message: 'Unable to send message right now.' });
  }
};
