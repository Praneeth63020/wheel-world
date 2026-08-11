const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  category: {
    type: String,
    enum: ["SUV", "Sedan", "Hatchback", "Electric", "Sports", "Truck"],
    required: true,
  },
  price: { type: Number, required: true },
  emi: { type: Number },
  year: { type: Number, default: 2025 },
  fuelType: {
    type: String,
    enum: ["Petrol", "Diesel", "Electric", "Hybrid"],
    default: "Petrol",
  },
  mileage: { type: String },
  engine: { type: String },
  power: { type: String },
  transmission: { type: String, enum: ["Manual", "Automatic"], default: "Manual" },
  seats: { type: Number, default: 5 },
  image: { type: String, required: true },
  description: { type: String },
  features: [String],
  isElectric: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Car", carSchema);
