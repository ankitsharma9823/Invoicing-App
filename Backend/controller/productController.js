const Product = require("../models/product");

const createProduct = async (req, res) => {
  try {
    console.log("CREATE PRODUCT - USER ID:", req.user);
    console.log("CREATE PRODUCT - DATA RECEIVED:", req.body);
    
    const product = await Product.create({ ...req.body, userId: req.user });
    
    console.log("PRODUCT CREATED:", product);
    res.status(200).json({ product, msg: "Product created successfully" });
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error.message);
    res.status(500).json({ msg: "Internal Server Error", error: error.message });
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
