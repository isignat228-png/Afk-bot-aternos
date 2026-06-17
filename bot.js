const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'TweksMine.aternos.me',
  port: 23351,
  username: 'TweksMineAfkBot'
})

const PASSWORD = "jkk12399"

bot.on('spawn', () => {
  console.log("Bot joined")

  setTimeout(() => {
    bot.chat(`/register ${PASSWORD} ${PASSWORD}`)

    setTimeout(() => {
      bot.chat(`/login ${PASSWORD}`)
    }, 3000)

  }, 3000)
})

module.exports = bot