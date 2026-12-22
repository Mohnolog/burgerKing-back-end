const Category = require("../models/Category");

const defaultCategories = [
  { name: "Burgers", slug: "burgers" },
  { name: "Boissons", slug: "drinks" },
  { name: "Accompagnements", slug: "sides" },
];

// Premier démarrage : crée les catégories déjà utilisées par les produits existants
const createDefaultCategories = async () => {
  const count = await Category.countDocuments();
  if (count === 0) {
    await Category.insertMany(defaultCategories);
    console.log("Catégories par défaut créées");
  }
};

module.exports = createDefaultCategories;
