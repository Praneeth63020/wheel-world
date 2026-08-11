const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  city: { type: String },
  state: { type: String },
  phone: { type: String },
  interest: { type: String, enum: ["buy", "test-drive", "info", "general"], default: "general" },
  message: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Contact", contactSchema);
