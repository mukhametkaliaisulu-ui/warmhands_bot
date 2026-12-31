export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, phone, city, helpType, text } = req.body || {};

  const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  const message =
    `🕯 Новая заявка Warm Hands\n` +
    `Имя: ${name || '—'}\n` +
    `Телефон: ${phone || '—'}\n` +
    `Город: ${city || '—'}\n` +
    `Помощь: ${helpType || '—'}\n` +
    `Текст: ${text || '—'}`;
  

  const tgRes = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text: message })
  });

  if (!tgRes.ok) return res.status(500).json({ error: 'Telegram error' });
  return res.status(200).json({ ok: true });
}
