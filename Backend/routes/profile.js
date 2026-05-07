const express = require("express")
const router = express.Router();
const protect = require("../middlewares/authMiddleware")
const invoiceController = require("../controller/businessController")

router.route("/business")
.get(protect, invoiceController.getBusinessProfile) 
.patch(protect,invoiceController.updateBusiness);

module.exports = router;