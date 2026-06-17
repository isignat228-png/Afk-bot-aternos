const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'TweksMine.aternos.me',
  port: 23351,
  username: 'TweksMineAternosBot',
  version: '1.16.5'   // 🔥 ВАЖНО
})

bot.on('spawn', () => {
  console.log("Bot joined")

  setTimeout(() => {
    bot.chat('/register 12345678 12345678')

    setTimeout(() => {
      bot.chat('/login 12345678')
    }, 3000)

  }, 3000)
})

bot.on('error', err => console.log("ERROR:", err))
bot.on('end', () => console.log("Bot disconnected"))
