// ====== Imports ======
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ====== Config ======
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// ====== MongoDB Connection ======
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// ====== Schemas ======
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "user" }, // 'user' or 'admin'
  cart: [
    {
      venueId: mongoose.Schema.Types.ObjectId,
      name: String,
      price: Number,
      quantity: { type: Number, default: 1 },
    },
  ],
});

const venueSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String,
});

const bookingSchema = new mongoose.Schema({
  userEmail: String,
  venueName: String,
  themeName: String,
  quantity: Number,
  totalPrice: Number,
  date: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);
const Venue = mongoose.model("Venue", venueSchema);
const Booking = mongoose.model("Booking", bookingSchema);
const advancePaymentSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  venueName: { type: String, required: true },
  date: { type: Date, required: true },
  amount: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});
const AdvancePayment = mongoose.model("AdvancePayment", advancePaymentSchema);

// ====== Middleware for JWT Auth ======
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Access denied" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(400).json({ error: "Invalid token" });
  }
};

// ====== Auth Routes ======
app.post("/api/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  try {
    const user = new User({ name, email, password: hashed });
    await user.save();
    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "User already exists or invalid data" });
  }
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ error: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

  const token = jwt.sign(
    { email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );
  res.json({ message: "Login successful", token, role: user.role });
});

// ====== Venue Routes ======
app.get("/api/venues", async (req, res) => {
  const venues = await Venue.find();
  res.json(venues);
});

// Admin: Add or Update venue
app.post("/api/admin/venue", verifyToken, async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ error: "Not authorized" });

  const { name, price, description, image } = req.body;
  const venue = new Venue({ name, price, description, image });
  await venue.save();
  res.json({ message: "Venue added successfully" });
});

// ====== Cart & Booking Routes ======
app.post("/api/cart/add", verifyToken, async (req, res) => {
  const { venueId, name, price } = req.body;
  const user = await User.findOne({ email: req.user.email });
  user.cart.push({ venueId, name, price });
  await user.save();
  res.json({ message: "Added to cart" });
});

app.get("/api/cart", verifyToken, async (req, res) => {
  const user = await User.findOne({ email: req.user.email });
  res.json(user.cart);
});

app.post("/api/cart/checkout", verifyToken, async (req, res) => {
  const user = await User.findOne({ email: req.user.email });
  if (!user.cart.length) return res.json({ error: "Cart is empty" });

  const bookings = user.cart.map((item) => ({
    userEmail: user.email,
    venueName: item.name,
    quantity: item.quantity,
    totalPrice: item.price * item.quantity,
  }));
  await Booking.insertMany(bookings);

  user.cart = [];
  await user.save();

  res.json({ message: "Booking successful" });
});

// ====== Availability & Booking with Date ======
// Check if a venue is available for a given date (day-level)
app.get("/api/availability", async (req, res) => {
  try {
    const { venueName, themeName, date } = req.query;
    if (!venueName || !date) {
      return res.status(400).json({ error: "venueName and date are required" });
    }
    const target = new Date(date);
    const start = new Date(target);
    start.setHours(0, 0, 0, 0);
    const end = new Date(target);
    end.setHours(23, 59, 59, 999);

    // If either venue or selected theme is already booked on that date, block
    const clash = await Booking.findOne({
      $and: [
        { date: { $gte: start, $lte: end } },
        {
          $or: [
            { venueName },
            ...(themeName ? [{ themeName }] : []),
          ],
        },
      ],
    });
    const available = !clash;
    res.json({ available });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create a booking only if available (supports JWT or userEmail in body)
app.post("/api/book", async (req, res) => {
  try {
    const { venueName, themeName, quantity, totalPrice, date, userEmail } = req.body;
    if (!venueName || !date || !(userEmail || (req.user && req.user.email))) {
      return res.status(400).json({ error: "venueName, date and userEmail are required" });
    }
    const target = new Date(date);
    const start = new Date(target);
    start.setHours(0, 0, 0, 0);
    const end = new Date(target);
    end.setHours(23, 59, 59, 999);

    const emailToUse = (req.user && req.user.email) ? req.user.email : userEmail;

    const clash = await Booking.findOne({
      $and: [
        { date: { $gte: start, $lte: end } },
        {
          $or: [
            { venueName },
            ...(themeName ? [{ themeName }] : []),
          ],
        },
      ],
    });
    if (clash) {
      return res.status(409).json({ error: "Venue already booked for selected date" });
    }

    const booking = new Booking({
      userEmail: emailToUse,
      venueName,
      themeName,
      quantity: quantity ?? 1,
      totalPrice: totalPrice ?? 0,
      date: target,
    });
    await booking.save();
    res.json({ message: "Booking confirmed", bookingId: booking._id });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


// ====== Admin View ======
app.get("/api/admin/bookings", verifyToken, async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ error: "Not authorized" });
  const all = await Booking.find();
  res.json(all);
});

// ====== Serve Frontend (HTML, CSS, JS) ======
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../frontend")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// ====== Start Server ======
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
