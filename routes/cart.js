const express = require("express");
const router = express.Router();
const Car = require("../models/Car");

// ─── View Cart ───────────────────────────────────────────
router.get("/", (req, res) => {
  res.render("cart", { cart: req.session.cart || [] });
});

// ─── Add to Cart ─────────────────────────────────────────
router.post("/add", async (req, res) => {
  try {
    const car = await Car.findById(req.body.carId);
    if (!car) return res.redirect("/models");

    const exists = req.session.cart.find((c) => c.id === car._id.toString());
    if (!exists) {
      req.session.cart.push({
        id: car._id.toString(),
        name: car.name,
        brand: car.brand,
        price: car.price,
        emi: car.emi,
        image: car.image,
        category: car.category,
      });
    }

    if (req.headers["content-type"]?.includes("application/json")) {
      return res.json({ success: true, cartCount: req.session.cart.length });
    }
    res.redirect("/cart");
  } catch (err) {
    res.redirect("/models");
  }
});

// ─── Remove from Cart ────────────────────────────────────
router.post("/remove", (req, res) => {
  req.session.cart = req.session.cart.filter((c) => c.id !== req.body.carId);
  if (req.headers["content-type"]?.includes("application/json")) {
    return res.json({ success: true, cartCount: req.session.cart.length });
  }
  res.redirect("/cart");
});

// ─── Clear Cart ──────────────────────────────────────────
router.post("/clear", (req, res) => {
  req.session.cart = [];
  res.redirect("/cart");
});

module.exports = router;
