require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const methodOverride = require("method-override");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/wheelworld";

// ─── Middleware ───────────────────────────────────────────
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "wheelworld-secret-key",
    resave: false,
    saveUninitialized: true,
  })
);

// Make session cart available to all templates
app.use((req, res, next) => {
  if (!req.session.cart) req.session.cart = [];
  res.locals.cart = req.session.cart;
  res.locals.cartCount = req.session.cart.length;
  res.locals.currentPath = req.path;
  next();
});

// ─── Routes ──────────────────────────────────────────────
const pageRoutes = require("./routes/pages");
const apiRoutes = require("./routes/api");
const cartRoutes = require("./routes/cart");

app.use("/", pageRoutes);
app.use("/api", apiRoutes);
app.use("/cart", cartRoutes);

// ─── 404 Handler ─────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render("404");
});

// ─── Connect DB & Start ──────────────────────────────────
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () =>
      console.log(`🚗 Wheel World running at http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    console.log("⚡ Starting without database...");
    app.listen(PORT, () =>
      console.log(`🚗 Wheel World running at http://localhost:${PORT} (no DB)`)
    );
  });
