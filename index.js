const { Telegraf } = require('telegraf');

const bot = new Telegraf('8448102452:AAFhD2QqHVKTLExgPyJuGUrKS17SgKBspFw');

bot.start((ctx) => {
  ctx.reply('Welcome to ChatAnyone! 🚀');
});

bot.launch();

console.log('Bot Started...');

