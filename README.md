# 🚗 WHEEL WORLD — Full Stack Car Dealership Website

A complete full-stack car dealership website built with **Node.js, Express, MongoDB, EJS** — featuring responsive design, session-based cart, and a polished UI.

![Tech Stack](https://img.shields.io/badge/Node.js-Express-green) ![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen) ![EJS](https://img.shields.io/badge/Templates-EJS-yellow) ![Responsive](https://img.shields.io/badge/Design-Responsive-blue)

---

## 📸 Features

- **Home Page** — Hero banner, Find Your Car options, EV showcase, contact form, featured car
- **Electric Vehicles** — Dedicated EV page with stats and listings
- **All Models** — Full car catalog with search, filter by category/fuel, and sort
- **Car Detail** — Individual car pages with specs, features, and related cars
- **Cart** — Session-based cart: add, remove, clear, and view summary
- **Test Drive Booking** — Book a test drive with date and location selection
- **Locations** — All showroom locations with Google Maps links
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Animated UI** — Scroll reveal animations, hover effects, smooth transitions

---

## 🛠️ Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Frontend   | HTML, CSS, EJS, JS      |
| Backend    | Node.js, Express.js     |
| Database   | MongoDB + Mongoose      |
| Sessions   | express-session         |
| Icons      | Font Awesome 6          |
| Fonts      | Google Fonts (Oswald, Barlow) |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18+)
- **MongoDB** (local or Atlas)

### 1. Install Dependencies
```bash
cd wheel-world
npm install
```

### 2. Configure Environment
Edit `.env` with your MongoDB URI:
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/wheelworld
SESSION_SECRET=your-secret-here
```

For MongoDB Atlas:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/wheelworld
```

### 3. Seed the Database
```bash
npm run seed
```
This populates the DB with 12 sample cars (Fortuner, Thar, Creta, ZS EV, Nexon EV, City, Verna, i20, Ioniq 5, Scorpio N, Baleno, XUV400 EV).

### 4. Start the Server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### 5. Open in Browser
```
http://localhost:3000
```

---

## 📁 Project Structure

```
wheel-world/
├── server.js              # Express server + MongoDB connection
├── package.json
├── seed.js                # Database seeder with 12 cars
├── .env                   # Environment variables
│
├── models/
│   ├── Car.js             # Car schema (name, brand, price, specs...)
│   ├── Contact.js         # Contact/interest form submissions
│   └── TestDrive.js       # Test drive bookings
│
├── routes/
│   ├── pages.js           # Page routes (home, electric, models, etc.)
│   ├── api.js             # API routes (contact form, test drive)
│   └── cart.js            # Cart routes (add, remove, clear)
│
├── views/
│   ├── partials/
│   │   ├── header.ejs     # <head> meta, fonts, CSS links
│   │   ├── navbar.ejs     # Responsive navbar with hamburger
│   │   └── footer.ejs     # Footer with links, social, copyright
│   ├── index.ejs          # Home page
│   ├── electric.ejs       # Electric vehicles page
│   ├── models.ejs         # All models with filters
│   ├── car-detail.ejs     # Single car page
│   ├── cart.ejs           # Shopping cart
│   ├── test-drive.ejs     # Test drive booking
│   ├── locations.ejs      # Showroom locations
│   └── 404.ejs            # Error page
│
└── public/
    ├── css/style.css       # Complete responsive stylesheet
    ├── js/main.js          # Client-side JS (nav, animations)
    └── images/             # Local images (Fortuner, EV Car)
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Target         |
|------------|----------------|
| > 1024px   | Desktop        |
| ≤ 1024px   | Tablet         |
| ≤ 768px    | Mobile         |
| ≤ 480px    | Small mobile   |

---

## 🔌 API Endpoints

| Method | Route             | Description           |
|--------|-------------------|-----------------------|
| GET    | /                 | Home page             |
| GET    | /electric         | EV listings           |
| GET    | /models           | All models + filters  |
| GET    | /car/:id          | Car detail page       |
| GET    | /cart             | View cart             |
| GET    | /test-drive       | Test drive form       |
| GET    | /locations        | Showroom locations    |
| POST   | /api/contact      | Submit contact form   |
| POST   | /api/test-drive   | Book test drive       |
| POST   | /cart/add         | Add to cart           |
| POST   | /cart/remove      | Remove from cart      |
| POST   | /cart/clear       | Clear entire cart     |

---

Built with ❤️ for Wheel World
