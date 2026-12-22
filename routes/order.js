const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const isAdmin = require("../middlewares/auth");

// 1. Créer une nouvelle commande -> POST /api/orders
router.post("/", async (req, res) => {
  try {
    const { items, amount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Le panier ne peut pas être vide" });
    }

 // Génération d'un numéro de ticket à 3 chiffres (ex: 042)
    const ticketNumber = Math.floor(100 + Math.random() * 900).toString();

    const newOrder = new Order({
      items,
      amount,
      ticketNumber,
      status: "en préparation",
      createdAt: new Date()
    });

    await newOrder.save();

    return res.status(201).json({
      success: true,
      message: "Commande validée avec succès",
      ticketNumber: newOrder.ticketNumber,
      order: newOrder
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// 2. Récupérer toutes les commandes -> GET /api/orders
router.get("/", isAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// 3. Mettre à jour le statut d'une commande -> POST /api/orders/status
router.post("/status", isAdmin, async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: "Commande introuvable" });
    }

    return res.status(200).json({ success: true, message: "Statut mis à jour", data: updatedOrder });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// 4. Supprimer une commande -> DELETE /api/orders/:id
router.delete("/:id", isAdmin, async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({ success: false, message: "Commande introuvable" });
    }

    return res.status(200).json({ success: true, message: "Commande supprimée avec succès" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;