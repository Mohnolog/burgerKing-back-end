// Usage (depuis back-end/) : node tools/resetPassword.js email@exemple.fr
require("dotenv").config();
const readline = require("readline/promises");
const mongoose = require("mongoose");
const uid2 = require("uid2");
const SHA256 = require("crypto-js/sha256");
const encBase64 = require("crypto-js/enc-base64");
const User = require("../models/User");

const run = async () => {
  const email = process.argv[2];
  if (!email) throw new Error("Indiquez l'email du compte.");

  await mongoose.connect(process.env.MONGODB_URI);
  const user = await User.findOne({ email });
  if (!user) throw new Error(`Aucun compte pour ${email}`);

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const password = await rl.question(`Nouveau mot de passe pour ${email} (8 caractères min.) : `);
  rl.close();
  if (password.length < 8) throw new Error("Mot de passe trop court, rien n'a été modifié.");

  // Même hachage que la route /signup
  user.salt = uid2(16);
  user.hash = SHA256(password + user.salt).toString(encBase64);
  await user.save();
  console.log("Mot de passe modifié ✅");
};

run()
  .catch((error) => {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
