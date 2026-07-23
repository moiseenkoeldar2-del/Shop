// =====================
// My Shop - Script.js
// Часть 1
// =====================

const products = [
    {id:1,name:"Coca-Cola 2 л",price:60,category:"Напитки"},
    {id:2,name:"Sprite 2 л",price:50,category:"Напитки"},
    {id:3,name:"Mirinda 2 л",price:30,category:"Напитки"},
    {id:4,name:"Coca-Cola банка",price:30,category:"Напитки"},
    {id:5,name:"Pepsi банка",price:30,category:"Напитки"},
    {id:6,name:"Fanta банка",price:30,category:"Напитки"},
    {id:7,name:"Sprite банка",price:30,category:"Напитки"},
    {id:8,name:"Somersby банка",price:30,category:"Напитки"},

    {id:9,name:"Пластик для 3D ручки",price:500,category:"3D"},
    {id:10,name:"3D ручка",price:1000,category:"3D"},

    {id:11,name:"Игрушка-дрон",price:150,category:"Игрушки"},
    {id:12,name:"Улитка",price:55,category:"Игрушки"},

    {id:13,name:"Сумка",price:100,category:"Прочее"},
    {id:14,name:"Клей",price:50,category:"Прочее"},
    {id:15,name:"Камера",price:250,category:"Прочее"},
    {id:16,name:"Золотой слиток",price:100,category:"Прочее"},
    {id:17,name:"Декоративная купюра",price:50,category:"Прочее"},
    {id:18,name:"Салфетки",price:100,category:"Прочее"},
    {id:19,name:"Салфетки для уборки",price:150,category:"Прочее"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart));
}

function addToCart(id){

    const item = cart.find(p=>p.id===id);

    if(item){
        item.qty++;
    }else{
        cart.push({
            id:id,
            qty:1
        });
    }

    saveCart();
    updateCart();
}

function totalPrice(){

    let total = 0;

    cart.forEach(item=>{

        const product = products.find(p=>p.id===item.id);

        total += product.price * item.qty;

    });

    return total;

}
function removeFromCart(id){

    cart = cart.filter(item => item.id !== id);

    saveCart();

    updateCart();

}
cartItems.innerHTML += `
<div class="cart-item">

    <h4>${product.name}</h4>

    <p>${product.price} грн × ${item.qty}</p>

    <button onclick="changeQty(${item.id},-1)">➖</button>

    <span>${item.qty}</span>

    <button onclick="changeQty(${item.id},1)">➕</button>

    <button class="remove-btn" onclick="removeFromCart(${item.id})">
        🗑️ Удалить
    </button>

</div>
`;
// =======================
// Колесо удачи
// =======================

const wheelDiscounts = [
10,
20,
30,
40,
50,
60,
70,
90,
95,
100
];

let wheelDiscount =
Number(localStorage.getItem("wheelDiscount")) || 0;

function spinWheel(){

if(localStorage.getItem("wheelPlayed")){

alert(
"Вы уже получили скидку: "
+ wheelDiscount + "%"
);

return;

}

const random =
Math.floor(
Math.random() * wheelDiscounts.length
);

wheelDiscount =
wheelDiscounts[random];

localStorage.setItem(
"wheelDiscount",
wheelDiscount
);

localStorage.setItem(
"wheelPlayed",
"true"
);

alert(
"🎉 Вам выпала скидка "
+ wheelDiscount + "%"
);

}
// =======================
// Промокоды
// =======================

const promoCodes = {
    "SALE10": 10,
    "SALE20": 20,
    "SALE50": 50,
    "FREE100": 100
};

let promoDiscount = 0;
let promoName = "";

function applyPromo(){

    const input = document.getElementById("promo");

    if(!input) return;

    const code = input.value.trim().toUpperCase();

    if(promoCodes[code]){

        promoDiscount = promoCodes[code];
        promoName = code;

        alert("✅ Промокод применён: -" + promoDiscount + "%");

    }else{

        promoDiscount = 0;
        promoName = "";

        alert("❌ Промокод не найден");

    }

}
// =======================
// Чек и карточки
// =======================

function calculateCards() {

    let cards = 0;

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        cards += Math.floor((product.price * item.qty) / 50);

    });

    return cards;

}

function createReceipt() {

    let receipt = "🧾 ЧЕК\n\n";

    const orderNumber = Math.floor(Math.random() * 900000) + 100000;

    receipt += "📦 Заказ №" + orderNumber + "\n\n";

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        receipt +=
        product.name +
        " x" +
        item.qty +
        " = " +
        (product.price * item.qty) +
        " грн\n";

    });

    receipt += "\n💰 Итого: " + totalPrice() + " грн";

    receipt += "\n🎴 Карточек: " + calculateCards();

    alert(receipt);

}
async function placeOrder() {

    const order = {
        orderNumber: Math.floor(Math.random() * 900000) + 100000,
        discount: wheelDiscount,
        promoCode: promoName,
        promoDiscount: promoDiscount,
        cards: calculateCards(),
        total: totalPrice(),
        items: cart
    };

    try {

        const response = await fetch("/api/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(order)
        });

        if (!response.ok) {
            throw new Error("Ошибка отправки");
        }

        alert("✅ Заказ успешно оформлен!");

        cart = [];
        saveCart();
        updateCart();

    } catch (e) {

        alert("❌ Не удалось отправить заказ.");

    }
}
fetch("/api/order", {
 method:"POST",
 headers:{
  "Content-Type":"application/json"
 },
 body:JSON.stringify(order)
});
