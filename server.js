require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json({ limit: "1mb" }));
app.use(express.static(__dirname));

app.get("/api/health", (_request, response) => {
  response.json({ ok: true });
});

function orderText(order) {
  const lines = [
    `Noor Jewellery order ${order.id}`,
    `Status: ${order.status}`,
    `Customer: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Address: ${order.customer.address}, ${order.customer.city}`,
    `Preferred delivery: ${order.deliveryTime}`,
    `Payment: ${order.paymentLabel}`,
    `Payable: Rs. ${Number(order.payable).toLocaleString("en-PK")}`,
    "",
    ...order.items.map(item => `${item.name} x ${item.quantity}`)
  ];
  return lines.join("\n");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isValidEmail(value) {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function sendEmail(order) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.OWNER_EMAIL) {
    throw new Error("Email is not configured. Add a Gmail app password to SMTP_PASS in the local .env file.");
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT || 587) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.verify();

  const ownerEmail = await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.OWNER_EMAIL,
    subject: `New Noor Jewellery order ${order.id}`,
    text: orderText(order),
    replyTo: isValidEmail(order.customer.email)
      ? order.customer.email
      : undefined,
    html: `<h2>New Noor Jewellery order</h2><pre>${escapeHtml(orderText(order))}</pre>`
  });

  let customerSent = false;
  if (isValidEmail(order.customer.email)) {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: order.customer.email,
      subject: `We received your Noor Jewellery order ${order.id}`,
      text: [
        `Dear ${order.customer.name},`,
        "",
        `We have received your order ${order.id}.`,
        `Status: ${order.status}`,
        `Payable: Rs. ${Number(order.payable).toLocaleString("en-PK")}`,
        `Preferred delivery: ${order.deliveryTime}`,
        "",
        "Thank you for shopping with Noor Jewellery."
      ].join("\n"),
      html: `<h2>Order received</h2><p>Dear ${escapeHtml(order.customer.name)},</p><p>We have received your order <strong>${escapeHtml(order.id)}</strong>.</p><p>Payable: <strong>Rs. ${Number(order.payable).toLocaleString("en-PK")}</strong></p><p>Preferred delivery: ${escapeHtml(order.deliveryTime)}</p><p>Thank you for shopping with Noor Jewellery.</p>`
    });
    customerSent = true;
  }

  return { sent: true, ownerMessageId: ownerEmail.messageId, customerSent };
}

app.post("/api/orders", async (request, response) => {
  const order = request.body;
  if (!order || !order.id || !order.customer || !Array.isArray(order.items) || !order.items.length) {
    return response.status(400).json({ error: "Invalid order data." });
  }

  console.info("Received order request:", order.id);

  let emailResult;

  try {
    emailResult = await sendEmail(order);
    console.info("Email notification accepted for delivery:", order.id);
  } catch (error) {
    console.error("Email notification failed:", error.message);
    const status = error.message.startsWith("Email is not configured") ? 503 : 502;
    return response.status(status).json({ error: "Email notification failed. Check the server Terminal." });
  }

  return response.status(201).json({ ok: true, orderId: order.id, email: emailResult });
});

app.get("*", (_request, response) => {
  response.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`Noor Jewellery server listening on http://localhost:${port}`);
});
