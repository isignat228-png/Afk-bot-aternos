const mineflayer = require('mineflayer')

const CONFIG = {
  host: 'TweksMine.aternos.me',
  port: 23351,
  username: 'MyTweksMine',
  version: '1.16.5'
}

const PASSWORD = "12345699"

function startBot() {
  const bot = mineflayer.createBot(CONFIG)

  bot.on('spawn', () => {
    console.log("✅ Bot joined")

    setTimeout(() => {
      bot.chat(`/register ${PASSWORD} ${PASSWORD}`)
      setTimeout(() => {
        bot.chat(`/login ${PASSWORD}`)
      }, 3000)
    }, 3000)
  })

  bot.on('end', () => {
    console.log("❌ Disconnected, reconnecting in 5s...")
    setTimeout(startBot, 5000)
  })

  bot.on('error', (err) => {
    console.log("⚠️ Error:", err.message)
  })
}

startBot()
