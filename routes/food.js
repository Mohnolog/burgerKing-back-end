const express = require("express");
const router = express.Router();
const fileUpload = require("express-fileupload");
const cloudinary = require("cloudinary").v2;

const Food = require("../models/Food");
const Category = require("../models/Category");
const convertToBase64 = require("../tools/convertToBase64");
const isAdmin = require("../middlewares/auth");

// 1. Ajouter un produit -> POST /api/products/add
// On ajoute le middleware fileUpload() directement sur cette route
router.post("/add", isAdmin, fileUpload(), async (req, res) => {
  try {
    const { name, price, category } = req.body;

    // Validation des champs textes obligatoires
    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "Les champs name, price et category sont requis.",
      });
    }

    if (!(await Category.exists({ slug: String(category) }))) {
      return res.status(400).json({ success: false, message: "Cette catégorie n'existe pas." });
    }

    // 1. Instanciation du produit dans Mongoose (pour générer l'ID _id)
    const newFood = new Food({
      name,
      price,
      category,
    });

    let imageUrl = req.body.image || "https://via.placeholder.com/150";

    // 2. Si une image fichier est transmise (via req.files.image)
    if (req.files?.image) {
      // Vérification du type MIME
      if (req.files.image.mimetype.slice(0, 5) !== "image") {
        return res
          .status(400)
          .json({ success: false, message: "Le fichier doit être une image." });
      }

      // Upload vers Cloudinary dans un dossier propre "king-burger/products/<id>"
      const result = await cloudinary.uploader.upload(
        convertToBase64(req.files.image),
        {
          folder: `king-burger/products/${newFood._id}`,
          public_id: "preview",
        }
      );

      // On récupère l'URL sécurisée renvoyée par Cloudinary
      imageUrl = result.secure_url;
    }

    // 3. Assignation de l'URL finale et sauvegarde
    newFood.image = imageUrl;
    await newFood.save();

    res.status(201).json({
      success: true,
      message: "Produit ajouté !",
      data: newFood,
    });
  } catch (error) {
    console.error("Erreur lors de l'ajout du produit :", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

// 2. Récupérer la liste -> GET /api/products
router.get("/", async (req, res) => {
  try {
    const listFood = await Food.find({});
    res.json({ success: true, data: listFood });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: "Error" });
  }
});

// 3. Supprimer un produit -> DELETE /api/products/:id
router.delete("/:id", isAdmin, async (req, res) => {
  try {
    const foodId = req.params.id;

    // Supprimer le dossier Cloudinary associé à ce produit s'il existe
    try {
      await cloudinary.api.delete_resources_by_prefix(
        `king-burger/products/${foodId}`
      );
      await cloudinary.api.delete_folder(`king-burger/products/${foodId}`);
    } catch (cloudinaryErr) {
      // On log si pas d'image sur Cloudinary, mais on n'interrompt pas la suppression BDD
      console.log(
        "Pas d'image Cloudinary associée ou déjà supprimée :",
        cloudinaryErr.message
      );
    }

    // Supprimer le document de la base MongoDB
    await Food.findByIdAndDelete(foodId);

    res.status(200).json({ success: true, message: "Food removed" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: "Error" });
  }
});

module.exports = router;
