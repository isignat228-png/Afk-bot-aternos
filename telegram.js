const TelegramBot = require('node-telegram-bot-api')
const mcBot = require('./bot')

const TOKEN = "8634910652:AAEdvpCj49c07EyBzviOe18M8g2pWqq05g4"

const tg = new TelegramBot(TOKEN, { polling: true })

tg.on('message', (msg) => {
  const text = msg.text
  const chatId = msg.chat.id

  if (!text) return

  if (text.startsWith('/say ')) {
    const msgToMc = text.slice(5)
    mcBot.chat(msgToMc)
    tg.sendMessage(chatId, "Sent to MC: " + msgToMc)
  }

  if (text === '/login') {
    mcBot.chat('/login 12345678')
    tg.sendMessage(chatId, "Login sent")
  }

  if (text === '/register') {
    mcBot.chat('/register 12345678 12345678')
    tg.sendMessage(chatId, "Register sent")
  }
})

console.log("Telegram bot running")