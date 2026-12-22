const express = require("express");
const router = express.Router();
const Stripe = require("stripe");

// Initialisation de Stripe avec la clé secrète stockée dans le fichier .env
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/payment", async (req, res) => {
  try {
    const { amount } = req.body; // Montant reçu du client (ex: 25.50)

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: "Montant invalide" });
    }

    // Stripe attend un montant en centimes (ex: 25.50 € => 2550 centimes)
    const amountInCents = Math.round(amount * 100);

    // Création de l'intention de paiement
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: "eur", // Devise en Euros
      // Carte uniquement : PayPal, Bancontact, etc. quittent le site et la commande serait perdue au retour
      payment_method_types: ["card"],
    });

    // On renvoie le clientSecret nécessaire au composant React
    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Erreur Stripe :", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;