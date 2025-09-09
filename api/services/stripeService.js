const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-06-20" });

async function createCheckoutSession({ priceId, customerEmail }) {
  return await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    customer_email: customerEmail,
    success_url: process.env.CLIENT_URL + "/payment/success",
    cancel_url: process.env.CLIENT_URL + "/payment/failure",
  });
}

module.exports = { createCheckoutSession };
