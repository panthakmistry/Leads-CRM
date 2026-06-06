const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    email: String,
    interestedServices: String,
    businessCategory: String,
    status: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);