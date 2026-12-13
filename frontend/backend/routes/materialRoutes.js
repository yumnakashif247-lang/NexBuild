
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Material = require("../models/Material");
const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

const FREE_LISTING_LIMIT = 3;

// Create uploads directory
const uploadDir = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Image storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueName + path.extname(file.originalname));
  }
});

// Image validation
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

// Vendor account check
const checkVendor = (req, res, next) => {
  if (req.user.accountType !== "vendor") {
    return res.status(403).json({
      success: false,
      message: "Only vendors can upload materials."
    });
  }

  next();
};

// Free listing limit
const checkListingLimit = async (req, res, next) => {
  try {
    const plan = String(req.user.plan || "free").toLowerCase();
    const isPremium = plan.includes("premium");

    if (isPremium) {
      return next();
    }

    const listingCount = await Material.countDocuments({
      vendor: req.user._id,
      status: { $ne: "rejected" }
    });

    if (listingCount >= FREE_LISTING_LIMIT) {
      return res.status(403).json({
        success: false,
        code: "FREE_LISTING_LIMIT_REACHED",
        message: "You have reached your 3 free listings. Upgrade to Premium.",
        upgradeRequired: true,
        listingCount,
        freeLimit: FREE_LISTING_LIMIT
      });
    }

    next();
  } catch (error) {
    console.error("Listing limit error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to check listing limit."
    });
  }
};

// GET MARKETPLACE MATERIALS
router.get("/", async (req, res) => {
  try {
    const { category, city, search } = req.query;

    const filter = {
      status: "active"
    };

    if (category && category !== "All") {
      filter.category = category;
    }

    if (city) {
      filter.city = { $regex: city, $options: "i" };
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } }
      ];
    }

    const materials = await Material.find(filter)
      .populate("vendor", "name businessName email phone")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: materials.length,
      materials
    });
  } catch (error) {
    console.error("Marketplace error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load marketplace."
    });
  }
});

// GET VENDOR'S OWN MATERIALS
router.get("/my", protect, checkVendor, async (req, res) => {
  try {
    const materials = await Material.find({
      vendor: req.user._id
    }).sort({ createdAt: -1 });

    const listingCount = await Material.countDocuments({
      vendor: req.user._id,
      status: { $ne: "rejected" }
    });

    const plan = String(req.user.plan || "free").toLowerCase();
    const isPremium = plan.includes("premium");

    res.json({
      success: true,
      materials,
      listingCount,
      freeLimit: FREE_LISTING_LIMIT,
      isPremium,
      canAddListing: isPremium || listingCount < FREE_LISTING_LIMIT
    });
  } catch (error) {
    console.error("Vendor materials error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load your materials."
    });
  }
});

// UPLOAD MATERIAL - AUTOMATICALLY ACTIVE
router.post(
  "/",
  protect,
  checkVendor,
  checkListingLimit,
  upload.array("images", 5),
  async (req, res) => {
    try {
      const {
        name,
        category,
        description,
        price,
        unit,
        quantity,
        condition,
        quality,
        city,
        location
      } = req.body;

      if (
        !name ||
        !category ||
        !description ||
        price === undefined ||
        price === "" ||
        !unit ||
        !quantity ||
        !condition ||
        !location
      ) {
        return res.status(400).json({
          success: false,
          message: "Please complete all required material details."
        });
      }

      if (
        !Number.isFinite(Number(price)) ||
        Number(price) < 0 ||
        !Number.isFinite(Number(quantity)) ||
        Number(quantity) < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid price and quantity."
        });
      }

      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Please upload at least one image."
        });
      }

      const imagePaths = req.files.map(
        file => "/uploads/" + file.filename
      );

      const material = await Material.create({
        vendor: req.user._id,
        name,
        category,
        description,
        price: Number(price),
        unit,
        quantity: Number(quantity),
        condition,
        quality: quality || "",
        city: city || "Karachi",
        location,
        images: imagePaths,
        status: "active"
      });

      res.status(201).json({
        success: true,
        message: "Material published successfully!",
        material
      });
    } catch (error) {
      console.error("Material upload error:", error);

      res.status(500).json({
        success: false,
        message: "Unable to upload material."
      });
    }
  }
);

// GET VENDOR PROFILE
router.get("/vendor/:vendorId", async (req, res) => {
  try {
    const vendor = await User.findById(req.params.vendorId)
      .select("name businessName email phone address accountType");

    if (!vendor || vendor.accountType !== "vendor") {
      return res.status(404).json({
        success: false,
        message: "Vendor not found."
      });
    }

    const materials = await Material.find({
      vendor: vendor._id,
      status: "active"
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      vendor,
      materials
    });
  } catch (error) {
    console.error("Vendor profile error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load vendor profile."
    });
  }
});

// GET SINGLE MATERIAL
router.get("/:id", async (req, res) => {
  try {
    const material = await Material.findOne({
      _id: req.params.id,
      status: "active"
    }).populate("vendor", "name businessName email phone");

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found."
      });
    }

    res.json({
      success: true,
      material
    });
  } catch (error) {
    console.error("Material details error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load material details."
    });
  }
});

module.exports = router;
