const Product = require("../models/product");

const createProduct = async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, userId: req.user });
    res.status(200).json({ product });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error", error });
  }
};
const getProduct = async (req, res) => {
  try {
    const userId = req.user;
    const product = await Product.find({ userId: userId });
    res.status(200).json({ product });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error", error });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      userId: req.user,
    });
    if (!product) return res.status(404).json({ msg: "Product not found" });
    res.status(200).json({ msg: "Product deleted" });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error", error });
  }
};

module.exports = { createProduct, getProduct , deleteProduct};
