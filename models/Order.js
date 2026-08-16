const mongoose = require("mongoose");

const Order = mongoose.model("Order", {
  ticketNumber: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, default: "en préparation" }, // Statuts : "en préparation", "prête", "récupérée"
  createdAt: { type: Date, default: Date.now },
  items: [
    {
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true }
    }
  ]
});

module.exports = Order;
