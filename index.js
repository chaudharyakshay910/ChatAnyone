const { Telegraf } = require("telegraf");

const bot = new Telegraf("8448102452:AAFhD2QqHVKTLExgPyJuGUrKS17SgKBspFw");

let waitingUser = null;
const activeChats = new Map();

bot.start((ctx) => {
  ctx.reply(
👋 Welcome to ChatAnyone!

Commands:
/find - Find a partner
/next - Next partner
/stop - Stop chat
  );
});

bot.command("find", (ctx) => {
  const id = ctx.from.id;

  if (activeChats.has(id)) {
    return ctx.reply("⚠️ You are already chatting.");
  }

  if (waitingUser === null) {
    waitingUser = id;
    return ctx.reply("🔍 Waiting for a partner...");
  }

  if (waitingUser === id) {
    return ctx.reply("⏳ Please wait...");
  }

  const partner = waitingUser;
  waitingUser = null;

  activeChats.set(id, partner);
  activeChats.set(partner, id);

  ctx.reply("✅ Partner found! Say hi 👋");
  bot.telegram.sendMessage(partner, "✅ Partner found! Say hi 👋");
});

bot.command("stop", (ctx) => {
  const id = ctx.from.id;

  if (waitingUser === id) {
    waitingUser = null;
    return ctx.reply("❌ Search cancelled.");
  }

  const partner = activeChats.get(id);

  if (!partner) {
    return ctx.reply("❌ You are not chatting.");
  }

  activeChats.delete(id);
  activeChats.delete(partner);

  ctx.reply("👋 Chat ended.");
  bot.telegram.sendMessage(partner, "❌ Partner left the chat.");
});

bot.command("next", (ctx) => {
  const id = ctx.from.id;

  const partner = activeChats.get(id);

  if (partner) {
    activeChats.delete(id);
    activeChats.delete(partner);

    bot.telegram.sendMessage(partner, "❌ Partner left. Finding a new partner...");
  }

  if (waitingUser === null) {
    waitingUser = id;
    return ctx.reply("🔍 Finding new partner...");
  }

  if (waitingUser === id) {
    return ctx.reply("⏳ Please wait...");
  }

  const newPartner = waitingUser;
  waitingUser = null;

  activeChats.set(id, newPartner);
  activeChats.set(newPartner, id);

  ctx.reply("✅ New partner found!");
  bot.telegram.sendMessage(newPartner, "✅ New partner found!");
});

bot.on("text", (ctx) => {
  const partner = activeChats.get(ctx.from.id);

  if (partner) {
    bot.telegram.sendMessage(partner, ctx.message.text);
  }
});

bot.launch();
console.log("Bot Started...");
