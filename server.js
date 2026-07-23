const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();

app.use(express.json());
app.use(express.static("."));


// ВПИШИ СЮДА СВОИ ДАННЫЕ
const BOT_TOKEN = "ТВОЙ_ТОКЕН";
const CHAT_ID = "ТВОЙ_ID";


const bot = new TelegramBot(BOT_TOKEN);


app.post("/api/order", async (req,res)=>{

    const order = req.body;

    let text = `
🛒 Новый заказ

📦 Номер: ${order.orderNumber}

🎟 Скидка: ${order.discount || 0}%

🏷 Промокод: ${order.promoCode || "нет"}

🎴 Карточки: ${order.cards}

💰 Сумма: ${order.total} грн

Товары:
`;

    order.items.forEach(item=>{
        text += `\nID товара: ${item.id} | Кол-во: ${item.qty}`;
    });


    await bot.sendMessage(CHAT_ID,text);

    res.json({
        ok:true
    });

});


app.listen(3000,()=>{
    console.log("Магазин запущен");
});
