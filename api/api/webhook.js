export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(200).send('ok');

  const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const update = req.body;

  if (update.message && update.message.text === '/start') {
    const chatId = update.message.chat.id;
    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: '✦ Добро пожаловать в Warm Hands!\n\nЗдесь мы собираем тепло для тех, кому оно нужно. Напишите /help, чтобы узнать, как помочь.'
      })
    });
  }

  return res.status(200).send('ok');
}
