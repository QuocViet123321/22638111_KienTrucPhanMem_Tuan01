const express = require("express");
const amqp = require("amqplib");

const app = express();
app.use(express.json());

let channel;
const QUEUE = "email_queue";

async function connectRabbitMQ() {
  const conn = await amqp.connect("amqp://localhost");
  channel = await conn.createChannel();
  await channel.assertQueue(QUEUE, { durable: true });
}

app.post("/order", async (req, res) => {
  const { email, product } = req.body;

  // 1️⃣ Giả lập lưu DB
  const orderId = Math.floor(Math.random() * 100000);
  console.log("✅ Order created:", orderId);

  // 2️⃣ Push job vào queue
  const job = {
    orderId,
    email,
    product,
  };

  channel.sendToQueue(QUEUE, Buffer.from(JSON.stringify(job)), {
    persistent: true,
  });

  // 3️⃣ Trả response ngay
  res.json({
    message: "Order created successfully",
    orderId,
  });
});

app.listen(3000, async () => {
  await connectRabbitMQ();
  console.log("🚀 Order Service running on port 3000");
});
