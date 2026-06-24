import { Router } from "express";
import Stripe from "stripe";
import { db, enrollmentsTable } from "@workspace/db";
import { requireAuth } from "../lib/auth";
import type { Request } from "express";

const router = Router();

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY not set");
  return new Stripe(key);
}

router.post("/checkout", requireAuth, async (req, res) => {
  const user = (req as Request & { user: { userId: number; email: string } }).user;
  const stripe = getStripe();

  const priceId = process.env.STRIPE_PRICE_ID;
  if (!priceId) {
    res.status(500).json({ error: "STRIPE_PRICE_ID not configured" });
    return;
  }

  const domains = process.env.REPLIT_DOMAINS?.split(",")[0];
  const base = domains ? `https://${domains}` : "http://localhost:80";

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    metadata: { userId: String(user.userId) },
    customer_email: user.email,
    success_url: `${base}/course?enrolled=1`,
    cancel_url: `${base}/course`,
  });

  res.json({ url: session.url });
});

router.post("/webhook", async (req, res) => {
  const sig = req.headers["stripe-signature"] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  const rawBody = (req as Request & { rawBody?: Buffer }).rawBody ?? req.body as Buffer;
  let event: Stripe.Event;
  try {
    if (webhookSecret && sig) {
      const stripe = getStripe();
      event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
    } else {
      event = (typeof rawBody === "string" ? JSON.parse(rawBody) : typeof rawBody?.toString === "function" ? JSON.parse(rawBody.toString()) : req.body) as Stripe.Event;
    }
  } catch {
    res.status(400).json({ error: "Webhook signature invalid" });
    return;
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = Number(session.metadata?.userId);
    if (userId) {
      await db.insert(enrollmentsTable).values({
        userId,
        stripeSessionId: session.id,
        status: "active",
      }).onConflictDoNothing();
    }
  }

  res.json({ received: true });
});

export default router;
