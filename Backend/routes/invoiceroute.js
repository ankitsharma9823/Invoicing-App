const express = require("express");
const router = express.Router();

const protect = require("../middlewares/authMiddleware");
const invoiceController = require("../controller/invoiceController");

router
  .route("/invoice")
  .post(protect, invoiceController.createInvoice)
  .get(protect, invoiceController.getInvoices);
router
  .route("/invoice/:id")
  .get(protect, invoiceController.getInvoiceById)
  .delete(protect, invoiceController.deleteInvoice);
router
  .route("/invoice/:id/status")
  .patch(protect, invoiceController.updateInvoiceStatus);

module.exports = router;