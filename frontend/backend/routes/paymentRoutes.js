const express = require("express");

const Payment = require("../models/Payment");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const {
      purpose,
      amount,
      method,
      description,
      reference
    } = req.body;

    const allowedPurposes = [
      "subscription",
      "listing",
      "material_order"
    ];

    if (!allowedPurposes.includes(purpose)) {
      return res.status(400).json({
        message: "Invalid payment purpose."
      });
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Enter a valid payment amount."
      });
    }

    const payment = await Payment.create({
      user: req.user._id,
      purpose,
      amount: Number(amount),
      method: method || "manual",
      description: description || "",
      reference: reference || "",
      status: "pending"
    });

    res.status(201).json({
      success: true,
      message: "Payment request created and is pending verification.",
      payment
    });
  } catch (error) {
    console.error("Payment error:", error);

    res.status(500).json({
      message: "Could not create payment request."
    });
  }
});

router.get("/my", protect, async (req, res) => {
  try {
    const payments = await Payment.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      payments
    });
  } catch (error) {
    res.status(500).json({
      message: "Could not load payment history."
    });
  }
});

module.exports = router;