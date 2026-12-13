
const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    unit: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    condition: {
      type: String,
      required: true
    },

    quality: {
      type: String,
      default: ""
    },

    city: {
      type: String,
      default: "Karachi"
    },

    location: {
      type: String,
      required: true
    },

    images: [{
      type: String
    }],

    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: ["pending", "active", "sold", "rejected"],
      default: "active"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Material", materialSchema);
