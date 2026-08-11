const express = require("express");
const router = express.Router();
const Car = require("../models/Car");

// ─── Home ────────────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    const featuredCars = await Car.find({ isFeatured: true }).limit(6);
    const electricCars = await Car.find({ isElectric: true }).limit(3);
    res.render("index", { featuredCars, electricCars });
  } catch (err) {
    res.render("index", { featuredCars: [], electricCars: [] });
  }
});

// ─── Electric Cars ───────────────────────────────────────
router.get("/electric", async (req, res) => {
  try {
    const cars = await Car.find({ isElectric: true });
    res.render("electric", { cars });
  } catch (err) {
    res.render("electric", { cars: [] });
  }
});

// ─── All Models ──────────────────────────────────────────
router.get("/models", async (req, res) => {
  try {
    const { category, fuel, sort, search } = req.query;
    let filter = {};
    if (category) filter.category = category;
    if (fuel) filter.fuelType = fuel;
    if (search) filter.name = { $regex: search, $options: "i" };

    let sortObj = {};
    if (sort === "price-low") sortObj.price = 1;
    else if (sort === "price-high") sortObj.price = -1;
    else if (sort === "newest") sortObj.year = -1;
    else sortObj.createdAt = -1;

    const cars = await Car.find(filter).sort(sortObj);
    res.render("models", { cars, query: req.query });
  } catch (err) {
    res.render("models", { cars: [], query: {} });
  }
});

// ─── Single Car Detail ──────────────────────────────────
router.get("/car/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).render("404");
    const related = await Car.find({
      category: car.category,
      _id: { $ne: car._id },
    }).limit(3);
    res.render("car-detail", { car, related });
  } catch (err) {
    res.status(404).render("404");
  }
});

// ─── Test Drive Page ─────────────────────────────────────
router.get("/test-drive", async (req, res) => {
  try {
    const cars = await Car.find({}, "name brand");
    res.render("test-drive", { cars, success: req.query.success });
  } catch (err) {
    res.render("test-drive", { cars: [], success: false });
  }
});

// ─── Locations ───────────────────────────────────────────
router.get("/locations", (req, res) => {
  const locations = [
    { city: "Mumbai", address: "Wheel World Showroom, Andheri West, Mumbai 400053", phone: "+91 22 4000 1234", hours: "10AM - 8PM" },
    { city: "Delhi", address: "Wheel World Showroom, Connaught Place, New Delhi 110001", phone: "+91 11 4000 5678", hours: "10AM - 8PM" },
    { city: "Bangalore", address: "Wheel World Showroom, MG Road, Bangalore 560001", phone: "+91 80 4000 9012", hours: "10AM - 8PM" },
    { city: "Indore", address: "Wheel World Showroom, Vijay Nagar, Indore 452010", phone: "+91 731 400 3456", hours: "10AM - 8PM" },
    { city: "Hyderabad", address: "Wheel World Showroom, Banjara Hills, Hyderabad 500034", phone: "+91 40 4000 7890", hours: "10AM - 9PM" },
    { city: "Chennai", address: "Wheel World Showroom, T. Nagar, Chennai 600017", phone: "+91 44 4000 2345", hours: "10AM - 8PM" },
  ];
  res.render("locations", { locations });
});

module.exports = router;
