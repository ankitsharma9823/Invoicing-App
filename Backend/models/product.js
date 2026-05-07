const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user", // Matches your User model name
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
  },
  vat: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  tax: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  description: {
    type: String,
    default: "",
  },
  unit: {
    type: String,
   category: { type: String },
  },
  Quantity: {
    type: Number,
    default: 1,
    min: 0,
  },
},{ timestamps: true });

const Product = mongoose.model("product",productSchema)
module.exports = Product;