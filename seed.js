require("dotenv").config();
const mongoose = require("mongoose");
const Food = require("./models/Food");

// Liste des produits réorganisée par catégorie avec leurs images et prix
const productsData = [
  // --- BURGERS ---
  { name: "Le Colosse", price: 8.7, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974773/king-burger/illustrations/le-colosse.svg" },
  { name: "Cheeseburger", price: 3.2, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974775/king-burger/illustrations/cheeseburger.svg" },
  { name: "Le Bûcheron", price: 9.3, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974778/king-burger/illustrations/le-bucheron.svg" },
  { name: "Le Double Fumé Croustillant", price: 9.8, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974779/king-burger/illustrations/le-double-fume-croustillant.svg" },
  { name: "Le Double Potager Cheese", price: 9.3, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974781/king-burger/illustrations/le-double-potager-cheese.svg" },
  { name: "Hamburger", price: 2.7, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974784/king-burger/illustrations/hamburger.svg" },
  { name: "Le Moussaillon", price: 3.9, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974786/king-burger/illustrations/le-moussaillon.svg" },
  { name: "Le Fumé Croustillant", price: 7.6, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974788/king-burger/illustrations/le-fume-croustillant.svg" },
  { name: "Le Potager", price: 7.2, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974789/king-burger/illustrations/le-potager.svg" },
  { name: "Double Cheeseburger", price: 2.9, category: "burgers", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974792/king-burger/illustrations/double-cheeseburger.svg" },

  // --- ACCOMPAGNEMENTS (SIDES) ---
  { name: "Petites frites", price: 2.7, category: "sides", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974185/king-burger/illustrations/petites-frites.svg" },
  { name: "Moyennes frites", price: 3.3, category: "sides", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974185/king-burger/illustrations/moyennes-frites.svg" },
  { name: "Grandes frites", price: 3.4, category: "sides", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974185/king-burger/illustrations/grandes-frites.svg" },
  { name: "Bouchées piquantes au fromage (4)", price: 4.0, category: "sides", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974794/king-burger/illustrations/bouchees-fromage-4.svg" },
  { name: "Nuggets dorés (6)", price: 6.3, category: "sides", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974795/king-burger/illustrations/nuggets-6.svg" },

  // --- BOISSONS (DRINKS) ---
  { name: "Cola (33cl)", price: 2.8, category: "drinks", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974185/king-burger/illustrations/cola.svg" },
  { name: "Cola sans sucres (50cl)", price: 3.6, category: "drinks", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974185/king-burger/illustrations/cola-sans-sucres.svg" },
  { name: "Eau minérale (50cl)", price: 3.2, category: "drinks", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974185/king-burger/illustrations/eau-minerale.svg" },
  { name: "Limonade citron (50cl)", price: 3.6, category: "drinks", image: "https://res.cloudinary.com/dbybcznqo/image/upload/v1797974185/king-burger/illustrations/limonade-citron.svg" }
];

const seedDB = async () => {
  try {
    // 1. Connexion à la BDD
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connecté à MongoDB pour le seeding 🍃");

    // 2. Nettoyage de la collection
    await Food.deleteMany({});
    console.log("Anciens produits supprimés.");

    // 3. Insertion des nouveaux produits
    await Food.insertMany(productsData);
    console.log("Nouveaux produits insérés avec succès ! ✅");

    // 4. Fermeture de la connexion
    await mongoose.connection.close();
    console.log("Connexion fermée.");
  } catch (error) {
    console.error("Erreur de seeding :", error.message);
  }
};

seedDB();