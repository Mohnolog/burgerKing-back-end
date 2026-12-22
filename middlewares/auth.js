const User = require("../models/User");

const isAdmin = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "") || req.cookies.token;

    // Un cookie "j:{...}" est converti en objet : on n'accepte que du texte
    if (!token || typeof token !== "string") {
      return res.status(401).json({ message: "Non autorisé, token manquant" });
    }

    const user = await User.findOne({ token });
    if (!user || user.userType !== "Admin") {
      return res.status(403).json({ message: "Accès réservé aux administrateurs" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = isAdmin;