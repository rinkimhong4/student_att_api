const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const BOT_TOKEN = "8473266725:AAFpNZ2pBqWa7mxIbcw1iL3aQUlGl_LZU24";
const CHAT_ID = "-5230456209"; // your group id

app.post("/product-order", async (req, res) => {
  const { customerName, phone, address, products, totalAmount } = req.body;

  try {
    // Format product list
    let productList = "";
    products.forEach((item, index) => {
      productList += `
${index + 1}. <b>${item.name}</b>
   Qty: ${item.qty}
   Price: $${item.price}
   Subtotal: $${item.qty * item.price}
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

🕒 <b>Order Time:</b> ${new Date().toLocaleString()}
`;

    await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: message,
      parse_mode: "HTML",
    });

    res.json({ success: true });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to send order" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
