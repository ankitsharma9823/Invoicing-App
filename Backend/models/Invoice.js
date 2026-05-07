const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    invoiceNumber: {
      type: String,
    },
    customerName: {
      type: String,
      required: true,
    },

    customerEmail: {
      type: String,
      required: true,
    },

    customerAddress: {
      type: String,
      required: true,
    },
    businessName: {
      type: String,
      required: true,
    },

    businessEmail: {
      type: String,
      required: true,
    },

    logo: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["unpaid", "paid", "partially-paid", "overdue"],
      default: "unpaid",
    },
    paidAmount: {
      type: Number,
      default: 0,
    },
    template: {
      type: String,
      enum: ["modern", "classic", "minimal"],
      default: "modern",
    },
    dueDate: {
      type: Date,
      default: () => new Date(+new Date() + 7 * 24 * 60 * 60 * 1000),
    },
    items: [
      {
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },
        vat: { type: Number, default: 0 },
        tax: { type: Number, default: 0 },
      },
    ],
    total: {
      type: Number,
      default: 0,
    },
    vatTotal: {
      type: Number,
      default: 0,
    },
    taxTotal: {
      type: Number,
      default: 0,
    },
    grandTotal: {
      type: Number,
      default: 0,
    },
    balanceDue: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Invoice", invoiceSchema);
