const express = require("express");
const router = express.Router();
const validator = require("validator");
const uid2 = require("uid2");
const SHA256 = require("crypto-js/sha256");
const encBase64 = require("crypto-js/enc-base64");
const fileUpload = require("express-fileupload");
const cloudinary = require("cloudinary").v2;

const User = require("../models/User");

// Clé secrète d'administration
const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY;

// Middleware pour vérifier le Token Bearer de l'utilisateur
const isAuthenticated = async (req, res, next) => {
  try {
    if (!req.headers.authorization) {
      return res.status(401).json({ message: "Non autorisé, token manquant" });
    }

    const token = req.headers.authorization.replace("Bearer ", "");
    const user = await User.findOne({ token });

    if (!user) {
      return res.status(401).json({ message: "Utilisateur introuvable" });
    }

    req.user = user; // On attache l'utilisateur à la requête
    next();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Le compte démo est partagé : il ne doit pas pouvoir changer la photo
const refuseDemo = (req, res, next) => {
  if (req.user.userType === "Demo") {
    return res.status(403).json({ message: "Action désactivée en mode démo" });
  }
  next();
};

// Convertisseur de fichier buffer vers Base64 pour Cloudinary
const convertToBase64 = (file) => {
  return `data:${file.mimetype};base64,${file.data.toString("base64")}`;
};

// ------------------- ROUTES D'AUTHENTIFICATION -------------------

// Inscription (Signup)
router.post("/signup", fileUpload(), async (req, res) => {
  try {
    const { email, username, password, confirm, userType, secretKey } = req.body;

    const role = userType === "Admin" ? "Admin" : "User";

    if (role === "Admin" && secretKey !== ADMIN_SECRET) {
      return res.status(403).json({ message: "Clé secrète Admin invalide" });
    }

    if (!email || !validator.isEmail(email)) {
      return res.status(400).json({ message: "Adresse email invalide" });
    }

    if (!password || password !== confirm || password.length < 8) {
      return res.status(400).json({
        message: "Le mot de passe doit contenir au moins 8 caractères et être identique à la confirmation",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Cet email existe déjà" });
    }

    const salt = uid2(16);
    const token = uid2(32);
    const hash = SHA256(password + salt).toString(encBase64);

    const newUser = new User({
      email,
      account: { username: username || email.split("@")[0] },
      userType: role,
      token,
      hash,
      salt,
    });

    await newUser.save();

    return res.status(201).json({
      _id: newUser._id,
      token: newUser.token,
      userType: newUser.userType,
      account: newUser.account,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Connexion (Login)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Utilisateur non trouvé" });
    }

    const newHash = SHA256(password + user.salt).toString(encBase64);
    if (user.hash !== newHash) {
      return res.status(401).json({ message: "Identifiants incorrects" });
    }

    return res.status(200).json({
      _id: user._id,
      token: user.token,
      userType: user.userType,
      account: user.account,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Déconnexion
router.post("/logout", (req, res) => {
  return res.status(200).json({ message: "Déconnexion réussie" });
});

// ------------------- GESTION DE L'AVATAR -------------------

// 1. Ajouter / Modifier la photo de profil
router.post("/upload-avatar", isAuthenticated, refuseDemo, fileUpload(), async (req, res) => {
  try {
    if (!req.files || !req.files.image) {
      return res.status(400).json({ success: false, message: "Aucune image envoyée" });
    }

    const picture = req.files.image;
    // Envoi de l'image sur Cloudinary dans un dossier "avatars"
    const uploadResult = await cloudinary.uploader.upload(convertToBase64(picture), {
      folder: "king-burger/avatars",
      public_id: `avatar_${req.user._id}`, // Écrase l'ancienne image si réuploadée
    });

    // Mise à jour de l'utilisateur dans MongoDB
    req.user.account.avatar = uploadResult.secure_url;
    await req.user.save();

    return res.status(200).json({
      success: true,
      imageUrl: uploadResult.secure_url,
      message: "Avatar mis à jour avec succès",
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// 2. Supprimer la photo de profil
router.delete("/remove-avatar", isAuthenticated, refuseDemo, async (req, res) => {
  try {
    // Suppression sur Cloudinary
    await cloudinary.uploader.destroy(`king-burger/avatars/avatar_${req.user._id}`);

    // Retrait du champ avatar dans MongoDB
    req.user.account.avatar = null;
    await req.user.save();

    return res.status(200).json({
      success: true,
      message: "Avatar supprimé avec succès",
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;