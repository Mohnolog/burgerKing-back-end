require("dotenv").config();
const mongoose = require("mongoose");
const Food = require("./models/Food");

// Liste des produits réorganisée par catégorie avec leurs images et prix
const productsData = [
  // --- BURGERS ---
  { name: "BIG KING XXL®", price: 8.7, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062094/RNCP31114/BurgerKing-exam/Images/BIG%20KING%20XXL%C2%AE.png" },
  { name: "Cheeseburger", price: 3.2, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062094/RNCP31114/BurgerKing-exam/Images/Cheeseburger.png" },
  { name: "Double Cheese Bacon XXL", price: 9.3, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062094/RNCP31114/BurgerKing-exam/Images/Double%20Cheese%20Bacon%20XXL.png" },
  { name: "Double Steakhouse", price: 9.8, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/Double%20Steakhouse.png" },
  { name: "Double WHOPPER® Cheese", price: 9.3, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/Double%20WHOPPER%C2%AE%20Cheese.png" },
  { name: "Hamburger", price: 2.7, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/Hamburger.png" },
  { name: "King Fish", price: 3.9, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062097/RNCP31114/BurgerKing-exam/Images/King%20Fish.png" },
  { name: "Steakhouse", price: 7.6, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/Steakhouse.png" },
  { name: "WHOPPER®", price: 7.2, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/WHOPPER%C2%AE.png" },
  { name: "Double Cheeseburger", price: 2.9, category: "burgers", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/Double%20Cheeseburger.png" },

  // --- ACCOMPAGNEMENTS (SIDES) ---
  { name: "Petites frites", price: 2.7, category: "sides", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062095/RNCP31114/BurgerKing-exam/Images/Petites%20frites.png" },
  { name: "Moyennes frites", price: 3.3, category: "sides", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/Moyennes%20frites.png" },
  { name: "Grandes frites", price: 3.4, category: "sides", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/Grandes%20frites.png" },
  { name: "Chili Cheese (4)", price: 4.0, category: "sides", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062094/RNCP31114/BurgerKing-exam/Images/Chili%20Cheese%20%284%29.png" },
  { name: "(6) King Nuggets", price: 6.3, category: "sides", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/%286%29%20King%20Nuggets.png" },

  // --- BOISSONS (DRINKS) ---
  { name: "Coca-Cola® (33cl)", price: 2.8, category: "drinks", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062095/RNCP31114/BurgerKing-exam/Images/Coca-Cola%C2%AE%20%2825cl%29.png" },
  { name: "Coca-Cola Sans Sucres® (50cl)", price: 3.6, category: "drinks", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062096/RNCP31114/BurgerKing-exam/Images/Coca-Cola%20Sans%20Sucres%C2%AE%20%2850cl%29.png" },
  { name: "Vittel® (50cl)", price: 3.2, category: "drinks", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062095/RNCP31114/BurgerKing-exam/Images/Vittel%C2%AE%20%2850cl%29.png" },
  { name: "Sprite® Goût Original (50cl)", price: 3.6, category: "drinks", image: "https://res.cloudinary.com/lereacteur-apollo/image/upload/v1700062095/RNCP31114/BurgerKing-exam/Images/Sprite%C2%AE%20Go%C3%BBt%20Original%20sans%20sucres%20%2850cl%29.png" }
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