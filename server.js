require("dotenv").config();
const express = require("express");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const READER_ID = process.env.STRIPE_READER_ID;
const PARKING_AMOUNT = 1000; // $10.00 in cents

// Charge $10 parking
app.post("/charge", async (req, res) => {
  try {
    // 1. Create a PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: PARKING_AMOUNT,
      currency: "usd",
      payment_method_types: ["card_present"],
      capture_method: "automatic",
      description: "Parking - $10",
    });

    // 2. Send it to the reader
    const reader = await stripe.terminal.readers.processPaymentIntent(
      READER_ID,
      { payment_intent: paymentIntent.id }
    );

    res.json({ success: true, reader });
  } catch (err) {
    console.error(err);
    res.json({ success: false, error: err.message });
  }
});

// Check payment status
app.get("/status/:paymentIntentId", async (req, res) => {
  try {
    const pi = await stripe.paymentIntents.retrieve(req.params.paymentIntentId);
    res.json({ status: pi.status });
  } catch (err) {
    res.json({ error: err.message });
  }
});

// Check reader status
app.get("/reader-status", async (req, res) => {
  try {
    const reader = await stripe.terminal.readers.retrieve(READER_ID);
    res.json({ status: reader.status, name: reader.label });
  } catch (err) {
    res.json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Parking POS running on port ${PORT}`));
