const axios = require("axios");

const BOT_TOKEN = "8473266725:AAFpNZ2pBqWa7mxIbcw1iL3aQUlGl_LZU24";
const CHAT_ID = "-5230456209"; // your group id

async function sendProductOrder(order) {
  const { customerName, phone, address, products } = order;

  let totalAmount = 0;
  let productList = "";

  products.forEach((item, index) => {
    const subtotal = item.qty * item.price;
    totalAmount += subtotal;

    productList += `
${index + 1}. <b>${item.name}</b>
   Qty: ${item.qty}
   Price: $${item.price}
   Subtotal: $${subtotal}
`;
  });

  const message = `
🛒 <b>NEW PRODUCT ORDER</b>

👤 <b>Customer:</b> ${customerName}
📞 <b>Phone:</b> ${phone}
📍 <b>Address:</b> ${address}

📦 <b>Products:</b>
${productList}

💰 <b>Total Amount:</b> $${totalAmount}
🕒 <b>Time:</b> ${new Date().toLocaleString()}
`;

  await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    chat_id: CHAT_ID,
    text: message,
    parse_mode: "HTML",
  });
}

module.exports = { sendProductOrder };
