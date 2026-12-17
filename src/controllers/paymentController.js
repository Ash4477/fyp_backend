import Stripe from "stripe";
import catchAsyncErrors from "../middlewares/catchAsyncErrors.js";
import { confirmOrderPayment } from "../services/orderService.js";

// Card payments are optional: without a key the rest of the API still runs
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

// ✅ Step 1: Create Checkout Session
export const createCheckoutSession = catchAsyncErrors(async (req, res) => {
  const { orderId, amount, currency } = req.body;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency,
          product_data: { name: "Order #" + orderId },
          unit_amount: amount,
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: "http://192.168.2.170:3000/success",
    cancel_url: "http://192.168.2.170:3000/cancel",
    metadata: { orderId }, // 👈 crucial for webhook
  });

  res.json({ url: session.url });
});

// ✅ Step 2: Webhook to confirm payment
export const handleWebhook = catchAsyncErrors(async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata.orderId;

    await confirmOrderPayment(orderId);
  }

  res.json({ received: true });
});
