const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");
const { requireAuth, JWT_SECRET } = require("../middleware/authMiddleware");
const { seedUserPortfolio } = require("../utils/seedUserPortfolio");

const router = express.Router();

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    clientId: user.clientId,
    funds: user.funds,
    createdAt: user.createdAt,
  };
}

function signToken(user) {
  return jwt.sign({ id: user._id, clientId: user.clientId }, JWT_SECRET, {
    expiresIn: "7d",
  });
}

async function generateUniqueClientId() {
  for (let i = 0; i < 10; i++) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const candidate = `ZD${num}`;
    const exists = await UserModel.exists({ clientId: candidate });
    if (!exists) return candidate;
  }
  return `ZD${Date.now().toString().slice(-6)}`;
}

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Full name is required." });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ message: "Valid email address is required." });
    }
    if (!password || password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await UserModel.findOne({ email: normalizedEmail });
    if (existing) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const clientId = await generateUniqueClientId();

    const user = await UserModel.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone ? phone.trim() : "",
      clientId,
      password: hashedPassword,
    });

    await seedUserPortfolio(user._id);

    const token = signToken(user);
    res.cookie("token", token, COOKIE_OPTIONS);

    return res.status(201).json({
      message: "Account created successfully.",
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res
      .status(500)
      .json({ message: "Unable to create account. Please try again." });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { identifier, email, password } = req.body;
    const rawId = (identifier || email || "").trim();

    if (!rawId || !password) {
      return res
        .status(400)
        .json({ message: "Email / Client ID and password are required." });
    }

    const query = rawId.includes("@")
      ? { email: rawId.toLowerCase() }
      : { clientId: rawId.toUpperCase() };

    const user = await UserModel.findOne(query);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = signToken(user);
    res.cookie("token", token, COOKIE_OPTIONS);

    return res.json({
      message: "Logged in successfully.",
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    console.error("Login error:", err);
    return res
      .status(500)
      .json({ message: "Unable to log in right now. Please try again." });
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  res.clearCookie("token", COOKIE_OPTIONS);
  return res.json({ message: "Logged out successfully." });
});

// GET /api/auth/me
router.get("/me", requireAuth, (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
});

// PUT /api/auth/profile
router.put("/profile", requireAuth, async (req, res) => {
  try {
    const { name, phone } = req.body;
    if (name !== undefined && !name.trim()) {
      return res.status(400).json({ message: "Name cannot be empty." });
    }

    if (name !== undefined) req.user.name = name.trim();
    if (phone !== undefined) req.user.phone = phone.trim();

    await req.user.save();
    return res.json({
      message: "Profile updated.",
      user: sanitizeUser(req.user),
    });
  } catch (err) {
    console.error("Profile update error:", err);
    return res.status(500).json({ message: "Failed to update profile." });
  }
});

module.exports = router;
