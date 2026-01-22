const amqp = require("amqplib");

const QUEUE = "email_queue";

async function startWorker() {
  const conn = await amqp.connect("amqp://localhost");
  const channel = await conn.createChannel();

  await channel.assertQueue(QUEUE, { durable: true });
  channel.prefetch(1);

  console.log("📨 Email Worker waiting for jobs...");

  channel.consume(QUEUE, async (msg) => {
    if (!msg) return;

    const job = JSON.parse(msg.content.toString());
    console.log("✉️ Sending email for order:", job.orderId);

    // ⏳ giả lập gửi email chậm
    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log(`✅ Email sent to ${job.email} for order ${job.orderId}`);

    channel.ack(msg);
  });
}

startWorker();
