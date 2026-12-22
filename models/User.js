const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  account: {
    username: { type: String, required: true },
    avatar: { type: String, default: null }, // 👈 Passer de Object à String
  },
  userType: { type: String, enum: ["User", "Admin", "Demo"], default: "User" },
  token: String,
  hash: String,
  salt: String,
});

module.exports = mongoose.model("User", userSchema);