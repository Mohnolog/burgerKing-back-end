const mongoose = require("mongoose");

const Category = mongoose.model("Category", {
  name: { type: String, required: true, trim: true, maxlength: 40 }, // Nom affiché, modifiable
  slug: { type: String, required: true, unique: true }, // Identifiant fixe, enregistré dans Food.category
});

module.exports = Category;
