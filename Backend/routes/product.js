const express = require("express")
const router = express.Router();
const productController = require("../controller/productController");
const protect = require("../middlewares/authMiddleware");

router.route("/products")
.get(protect,productController.getProduct)
.post(protect,productController.createProduct);
router.route("/products/:id").delete(protect,productController.deleteProduct);
module.exports = router;