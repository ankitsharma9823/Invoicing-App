const Invoice = require("../models/invoice");
const User = require("../models/Auth");
const { sendInvoiceEmail } = require("../utils/mailService");
const Product = require("../models/product");

const createInvoice = async (req, res) => {
  try {
    const data = req.body;
    const businessProfile = await User.findById(req.user);

    if (!businessProfile) {
      return res.status(404).json({ message: "Business profile not found" });
    }

    const items = Array.isArray(data.items) ? data.items : [];
    
    for (const item of items) {
      const product = await Product.findOne({ name: item.name, userId: req.user });
      
      if (product) {
        if (product.Quantity < item.quantity) {
          return res.status(400).json({ 
            message: `Insufficient stock for ${item.name}. Available: ${product.Quantity}` 
          });
        }
      }
    }

    let total = 0;
    let vatTotal = 0;
    let taxTotal = 0;
    for (const item of items) {
      const itemPrice = Number(item.price) || 0;
      const itemQty = Number(item.quantity) || 0;
      const itemVat = Number(item.vat) || 0;
      const itemTax = Number(item.tax) || 0;
      const itemSubtotal = itemPrice * itemQty;
      const itemVatAmount = (itemSubtotal * itemVat) / 100;
      const itemTaxAmount = (itemSubtotal * itemTax) / 100;
      total += itemSubtotal;
      vatTotal += itemVatAmount;
      taxTotal += itemTaxAmount;
      await Product.findOneAndUpdate(
        { name: item.name, userId: req.user },
        { $inc: { Quantity: -itemQty } }
      );
    }

    const grandTotal = total + vatTotal + taxTotal;
    const paid = Number(data.paidAmount) || 0;
    const balanceDue = grandTotal - paid;

    let calculatedStatus = "unpaid";
    if (paid >= grandTotal && grandTotal > 0) {
      calculatedStatus = "paid";
    } else if (paid > 0) {
      calculatedStatus = "partially-paid";
    }

    const count = await Invoice.countDocuments({ userId: req.user });
    const invoiceNumber = `INV-${(count + 1).toString().padStart(3, '0')}`;

    const invoice = await Invoice.create({
      userId: req.user,
      invoiceNumber,
      template: data.template || "modern",
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerAddress: data.customerAddress,
      businessName: businessProfile.businessName,
      businessEmail: businessProfile.businessEmail,
      businessAddress: businessProfile.address,
      logo: businessProfile.logoUrl || businessProfile.logo,
      items,
      total,
      vatTotal,
      taxTotal,
      grandTotal,
      paidAmount: paid,
      status: calculatedStatus,
      balanceDue: balanceDue,
      dueDate: data.dueDate || undefined
    });

    if (invoice.customerEmail) {
      try {
        sendInvoiceEmail(invoice.customerEmail, invoice);
      } catch (mailErr) {
        console.error("Email failed to send:", mailErr);
      }
    }

    return res.status(201).json(invoice);
  } catch (err) {
    console.error("Invoice Error:", err);
    return res.status(500).json({ message: err.message });
  }
};

const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ userId: req.user }).sort({ createdAt: -1 });
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findOne({
      _id: req.params.id,
      userId: req.user,
    });

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json(invoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findOneAndDelete({
      _id: req.params.id,
      userId: req.user,
    });
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }
    res.status(200).json({ msg: "Invoice Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateInvoiceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { paidAmount } = req.body;

    const invoice = await Invoice.findOne({ _id: id, userId: req.user });
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });

    const paid = Number(paidAmount);
    let newStatus = "unpaid";

    if (paid >= invoice.grandTotal) newStatus = "paid";
    else if (paid > 0) newStatus = "partially-paid";

    invoice.paidAmount = paid;
    invoice.status = newStatus;
    invoice.balanceDue = invoice.grandTotal - paid; 
    
    await invoice.save();

    res.status(200).json(invoice);
  } catch (error) {
    res.status(500).json({ message: "Failed to update" });
  }
};

module.exports = {
  createInvoice,
  getInvoices,
  getInvoiceById,
  deleteInvoice,
  updateInvoiceStatus,
};