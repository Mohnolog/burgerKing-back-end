require("dotenv").config();
const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cloudinary = require("cloudinary").v2;
const createDefaultCategories = require("./tools/createDefaultCategories");

// Configuration de Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const app = express();

// Configuration CORS pour autoriser l'envoi de cookies
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  process.env.FRONTEND_CLIENT_URL,
  process.env.FRONTEND_ADMIN_URL,
  "https://king-burger-client.netlify.app", // Client Netlify
  "https://king-burger-admin.netlify.app",  // 👈 Admin Netlify ajouté ici
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Autorise les requêtes sans origine (comme Postman) ou présentes dans la liste
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Bloqué par la politique CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Connexion à MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connecté à MongoDB 🍃");
    return createDefaultCategories();
  })
  .catch((err) => console.error("Erreur de connexion MongoDB :", err));

// Routes API
const foodRoutes = require("./routes/food");
const categoryRoutes = require("./routes/category");
const userRoutes = require("./routes/user");
const orderRoutes = require("./routes/order");
const paymentRoutes = require("./routes/payment");

app.use("/api/products", foodRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/user", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log("Server has started 🤓");
});


// première aroborescence du projet MERN "Le Roi du Burger" :

// le-roi-du-burger/
// │
// ├── server/                     # Partie BACK-END (Node.js / Express)
// │   ├── config/
// │   │   └── db.js               # Connexion à MongoDB
// │   ├── controllers/            # Logique (auth, produits, commandes)
// │   ├── models/                 # Schémas Mongoose (Product.js, Order.js, User.js)
// │   ├── routes/                 # Routes API (/api/products, /api/orders...)
// │   ├── middlewares/            # Middleware d'authentification (vérification du cookie JWT)
// │   ├── .env                    # Variables d'environnement (Secret JWT, URI MongoDB)
// │   ├── package.json
// │   └── server.js               # Fichier d'entrée du serveur Express
// │
// └── client/                     # Partie FRONT-END (React.js)
//     ├── src/
//     │   ├── components/         # Composants (Navbar, Panier, CarteProduit...)
//     │   ├── pages/              # Pages (BorneMenu, Confirmation, AdminLogin, AdminDashboard)
//     │   ├── context/            # État global (ex: CartContext pour le panier)
//     │   ├── App.js              # Gestion des routes (React Router)
//     │   └── index.js
//     ├── package.json
//     └── README.md





// La vision globale de ton architecture MERN
// Pour répondre parfaitement à ton besoin de gestion fidélité et d'accès Admin :
// +-----------------------+
//                                     |     MongoDB (Base)    |
//                                     | - Users (avec points) |
//                                     | - Products            |
//                                     | - Orders              |
//                                     +-----------+-----------+
//                                                 |
//                                     +-----------+-----------+
//                                     |     Backend Node/Express|
//                                     |      http://localhost:3000|
//                                     +----+-------------+----+
//                                          |             |
//                    +---------------------+             +---------------------+
//                    |                                                         |
//   +----------------v----------------+                       +----------------v----------------+
//   | Application Borne Client (Vite) |                       |  Application Dashboard Admin    |
//   |     http://localhost:5173       |                       |     http://localhost:5174       |
//   | - Inscription / Connexion Client|                       | - Connexion Admin Sécurisée     |
//   | - Prise de commande borne       |                       | - Suivi des commandes cuisine   |
//   | - Cumul de points Fidélité      |                       | - Consultation clients/fidélité |
//   +---------------------------------+                       +---------------------------------+