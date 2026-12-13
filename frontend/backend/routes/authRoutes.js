
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Generate login token
const createToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in backend .env");
  }

  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });
};

// Register Individual or Vendor
router.post("/register", async (req, res) => {
  try {
    const {
      name,
      businessName,
      email,
      phone,
      city,
      address,
      password,
      accountType
    } = req.body;

    if (
      !name ||
      !email ||
      !phone ||
      !address ||
      !password ||
      !accountType
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields."
      });
    }

    if (!["individual", "vendor"].includes(accountType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account type."
      });
    }

    if (accountType === "vendor" && !businessName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Business name is required."
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters."
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered. Please log in."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      businessName:
        accountType === "vendor" ? businessName.trim() : "",
      email: normalizedEmail,
      phone: phone.trim(),
      city: city || "Karachi",
      address: address.trim(),
      password: hashedPassword,
      accountType,
      isEmailVerified: true
    });

    const token = createToken(user._id);

    return res.status(201).json({
      success: true,
      message: "Your NexBuild account has been created successfully!",
      token,
      user: {
        id: user._id,
        name: user.name,
        businessName: user.businessName,
        email: user.email,
        accountType: user.accountType,
        plan: user.plan
      }
    });

  } catch (error) {
    console.error("Registration error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again."
    });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findOne({
      email: String(email).toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const token = createToken(user._id);

    return res.json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        businessName: user.businessName,
        email: user.email,
        accountType: user.accountType,
        plan: user.plan
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again."
    });
  }
});

module.exports = router;
