const mongoose = require("mongoose");

const testDriveSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  carModel: { type: String, required: true },
  preferredDate: { type: Date, required: true },
  location: { type: String },
  status: { type: String, enum: ["pending", "confirmed", "completed", "cancelled"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("TestDrive", testDriveSchema);
