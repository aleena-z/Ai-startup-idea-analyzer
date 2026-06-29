require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

const connectDB = require("./config/db");
const Idea = require("./models/idea");
const User = require("./models/user");

const app = express();

console.log("Server file loaded");

// =========================
// MIDDLEWARE
// =========================
app.use(cors({ origin: "*" }));
app.use(express.json());

// =========================
// DB CONNECTION
// =========================
connectDB()
  .then(() => console.log("DB Connected Successfully"))
  .catch(err => console.log("DB Connection Failed", err));
// =========================
// HOME ROUTES
// =========================
app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/create", (req, res) => {
  res.send("Create route working");
});

// =========================
// SIGNUP
// =========================
app.post("/api/signup", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      fullName,
      email,
      password: hashedPassword
    });

    await user.save();

    console.log("USER SAVED:", user);

    res.status(201).json({ message: "User created successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

// =========================
// LOGIN
// =========================
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.status(400).json({ message: "Wrong password" });

    res.json({ message: "Login successful" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

// =========================
// USER INFO UPDATE (✅ ADDED FIX)
// =========================
app.post("/api/user-info", async (req, res) => {
  try {
    const { email, address, phone, bio } = req.body;

    const updatedUser = await User.findOneAndUpdate(
      { email },
      {
        $set: {
          address,
          phone,
          bio
        }
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("USER UPDATED:", updatedUser);

    res.json({
      message: "User info saved successfully",
      user: updatedUser
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

// =========================
// AI IDEA ANALYSIS + SAVE
// =========================
app.post("/api/ideas", async (req, res) => {
  try {
    console.log("IDEA RECEIVED:", req.body);

    const {
      userEmail,
      startupName,
      budget,
      audience,
      idea
    } = req.body;

    const successScore = Math.floor(Math.random() * 20) + 80;
    const marketPotential = Math.floor(Math.random() * 15) + 85;
    const riskLevel = Math.floor(Math.random() * 30) + 10;
    const growthChance = Math.floor(Math.random() * 20) + 80;

    const newIdea = new Idea({
      userEmail,
      startupName,
      budget,
      audience,
      idea,
      successScore,
      marketPotential,
      riskLevel,
      growthChance
    });

    const saved = await newIdea.save();

    console.log("IDEA SAVED:", saved);

    res.json({
      successScore,
      marketPotential,
      riskLevel,
      growthChance
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

// =========================
// GET IDEAS
// =========================
app.get("/api/ideas", async (req, res) => {
  try {
    const { email } = req.query;

    const filter = email ? { userEmail: email } : {};

    const ideas = await Idea.find(filter).sort({ _id: -1 });

    res.json(ideas);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

// =========================
// CONTACT
// =========================
app.post("/api/contact", (req, res) => {
  console.log(req.body);
  res.json({ message: "Contact received" });
});

// =========================
// SERVER START
// =========================
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});