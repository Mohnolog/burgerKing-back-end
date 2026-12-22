const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Category = require("../models/Category");
const Food = require("../models/Food");
const isAdmin = require("../middlewares/auth");

const MAX_LENGTH = 40;

// "Nos Desserts glacés" => "nos-desserts-glaces"
const slugify = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "categorie";

// Renvoie un message d'erreur si le nom est invalide ou déjà pris, sinon null
const checkName = async (name, currentId = null) => {
  if (!name) return "Le nom de la catégorie est requis";
  if (name.length > MAX_LENGTH) return `Le nom ne doit pas dépasser ${MAX_LENGTH} caractères`;

  const categories = await Category.find({ _id: { $ne: currentId } });
  const isTaken = categories.some((c) => slugify(c.name) === slugify(name));
  return isTaken ? "Une catégorie porte déjà ce nom" : null;
};

const cleanName = (name) => (typeof name === "string" ? name.trim() : "");

// Un identifiant mal formé ne correspond à aucune catégorie
router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ success: false, message: "Catégorie introuvable" });
  }
  next();
});

// 1. Récupérer les catégories -> GET /api/categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find().sort({ _id: 1 }); // Ordre de création
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 2. Créer une catégorie -> POST /api/categories
router.post("/", isAdmin, async (req, res) => {
  try {
    const name = cleanName(req.body.name);
    const nameError = await checkName(name);
    if (nameError) {
      return res.status(400).json({ success: false, message: nameError });
    }

    // Une catégorie renommée garde son ancien slug : on ajoute un numéro s'il est occupé
    const baseSlug = slugify(name);
    let slug = baseSlug;
    for (let i = 2; await Category.exists({ slug }); i++) {
      slug = `${baseSlug}-${i}`;
    }

    const category = await Category.create({ name, slug });
    res.status(201).json({ success: true, message: "Catégorie créée", data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 3. Renommer une catégorie -> PUT /api/categories/:id
// Le slug ne change pas : les produits restent rattachés
router.put("/:id", isAdmin, async (req, res) => {
  try {
    const name = cleanName(req.body.name);
    const nameError = await checkName(name, req.params.id);
    if (nameError) {
      return res.status(400).json({ success: false, message: nameError });
    }

    const category = await Category.findByIdAndUpdate(req.params.id, { name }, { new: true });
    if (!category) {
      return res.status(404).json({ success: false, message: "Catégorie introuvable" });
    }
    res.json({ success: true, message: "Catégorie modifiée", data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 4. Supprimer une catégorie vide -> DELETE /api/categories/:id
router.delete("/:id", isAdmin, async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Catégorie introuvable" });
    }

    const productsCount = await Food.countDocuments({ category: category.slug });
    if (productsCount > 0) {
      return res.status(409).json({
        success: false,
        message: `Cette catégorie contient ${productsCount} produit(s) : supprimez-les d'abord`,
      });
    }

    await category.deleteOne();
    res.json({ success: true, message: "Catégorie supprimée" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
