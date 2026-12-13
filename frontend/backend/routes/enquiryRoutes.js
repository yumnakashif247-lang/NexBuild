
const express = require("express");

const Enquiry = require("../models/Enquiry");
const Material = require("../models/Material");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// SEND ENQUIRY - INDIVIDUAL ACCOUNT
router.post("/", protect, async (req, res) => {
  try {
    const { materialId, message } = req.body;

    if (req.user.accountType !== "individual") {
      return res.status(403).json({
        success: false,
        message: "Only individual accounts can send enquiries."
      });
    }

    if (!materialId || !message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Material and message are required."
      });
    }

    const material = await Material.findOne({
      _id: materialId,
      status: "active"
    });

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found."
      });
    }

    if (
      material.vendor.toString() ===
      req.user._id.toString()
    ) {
      return res.status(400).json({
        success: false,
        message: "You cannot enquire about your own listing."
      });
    }

    const enquiry = await Enquiry.create({
      buyer: req.user._id,
      vendor: material.vendor,
      material: material._id,
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: "Your enquiry has been sent to the vendor.",
      enquiry
    });

  } catch (error) {
    console.error("Enquiry creation error:", error);

    res.status(500).json({
      success: false,
      message: "Could not send enquiry."
    });
  }
});

// GET VENDOR ENQUIRIES
router.get("/vendor", protect, async (req, res) => {
  try {
    if (req.user.accountType !== "vendor") {
      return res.status(403).json({
        success: false,
        message: "Only vendors can access buyer enquiries."
      });
    }

    const enquiries = await Enquiry.find({
      vendor: req.user._id
    })
      .populate("buyer", "name email phone")
      .populate("vendor", "name businessName")
      .populate("material", "name price unit images")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: enquiries.length,
      enquiries
    });

  } catch (error) {
    console.error("Vendor enquiries error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load buyer enquiries."
    });
  }
});

// GET MY ENQUIRIES - INDIVIDUAL OR VENDOR
router.get("/my", protect, async (req, res) => {
  try {
    const filter =
      req.user.accountType === "vendor"
        ? { vendor: req.user._id }
        : { buyer: req.user._id };

    const enquiries = await Enquiry.find(filter)
      .populate("buyer", "name email phone")
      .populate("vendor", "name businessName")
      .populate("material", "name price unit images")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: enquiries.length,
      enquiries
    });

  } catch (error) {
    console.error("My enquiries error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load enquiries."
    });
  }
});

module.exports = router;
