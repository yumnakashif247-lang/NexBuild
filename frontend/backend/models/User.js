const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    businessName: {
      type: String,
      default: ""
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      required: true
    },

    city: {
      type: String,
      default: "Karachi"
    },

    address: {
      type: String,
      required: true
    },

    password: {
      type: String,
      required: true
    },

    accountType: {
      type: String,
      enum: ["individual", "vendor"],
      required: true
    },

    isEmailVerified: {
      type: Boolean,
      default: false
    },

    verificationToken: {
      type: String,
      default: null
    },

    verificationTokenExpiry: {
      type: Date,
      default: null
    },

    plan: {
      type: String,
      default: "free"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);