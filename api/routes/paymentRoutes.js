import dotenv from "dotenv";
import express from "express";
// import Stripe from "stripe";
import {
  makePayment,
  savePaymentContoller,
} from "../controllers/paymentController.js";
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

dotenv.config();

const router = express.Router();

router.post("/payment", makePayment);

router.post("/save-payment", savePaymentContoller);

export default router;
const express = require("express");
const controller = require("../controllers/paymentController");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

router.post("/checkout", controller.startCheckout);

// Raw body for webhook signature verification is handled in server.js
router.post("/webhook", (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature verification failed.", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    // TODO: mark payment success in DB
    console.log("Payment completed for:", session.customer_email);
  }

  res.json({ received: true });
});

module.exports = router;
