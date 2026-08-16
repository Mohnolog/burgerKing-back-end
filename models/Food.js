const mongoose = require("mongoose");

const Food = mongoose.model("Food", {
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true }, // ex: "burgers", "drinks", "sides"
  image: { type: String }           // Contient l'URL sécurisée : https://res.cloudinary.com/...
});

module.exports = Food;
