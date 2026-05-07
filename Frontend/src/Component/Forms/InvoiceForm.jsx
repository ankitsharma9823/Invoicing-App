import React, { useState, useEffect, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, User as UserIcon, FileText, CreditCard, ArrowLeft, Info } from "lucide-react";
import api from "../../api/axios";
import toast from "react-hot-toast";

// --- MOVED OUTSIDE TO PREVENT RE-MOUNTING ON EVERY KEYSTROKE ---
const SectionCard = ({ icon: Icon, title, action, children }) => (
  <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden mb-3">
    <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
      <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
        <Icon size={14} />
        {title}
      </div>
      {action}
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const CreateInvoice = () => {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [inventory, setInventory] = useState([]);

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerAddress: "",
      items: [{ name: "", quantity: 1, price: 0, vat: 0, tax: 0 }],
      paidAmount: 0,
      status: "unpaid",
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [clientRes, productRes] = await Promise.all([
          api.get("/v1/client"),
          api.get("/v1/products"),
        ]);
        setClients(Array.isArray(clientRes.data) ? clientRes.data : []);
        setInventory(productRes.data.product || []);
      } catch {
        toast.error("Failed to load data");
      }
    };
    fetchData();
  }, []);

  const handleClientSelect = (e) => {
    const client = clients.find((c) => c.name === e.target.value);
    if (client) {
      setValue("customerName", client.name);
      setValue("customerEmail", client.email || "");
      setValue("customerAddress", client.address || "");
    }
  };

  const items = watch("items");
  const paidAmount = Number(watch("paidAmount")) || 0;

  let total = 0;
  let vatTotal = 0;
  let taxTotal = 0;
  items.forEach((item) => {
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
  });

  const grandTotal = total + vatTotal + taxTotal;
  const balance = Math.max(0, grandTotal - paidAmount);

  useEffect(() => {
    let status = "unpaid";
    if (paidAmount >= grandTotal && grandTotal > 0) status = "paid";
    else if (paidAmount > 0 && paidAmount < grandTotal) status = "partially-paid";
    setValue("status", status);
  }, [paidAmount, grandTotal, setValue]);

  const currentStatus = watch("status");
  const statusStyle = {
    paid: "bg-emerald-50 text-emerald-700 border-emerald-100",
    "partially-paid": "bg-blue-50 text-blue-700 border-blue-100",
    unpaid: "bg-amber-50 text-amber-700 border-amber-100",
  }[currentStatus] || "bg-amber-50 text-amber-700 border-amber-100";

  const onSubmit = async (data) => {
    for (const item of data.items) {
      const prod = inventory.find(p => p.name === item.name);
      if (prod && Number(item.quantity) > Number(prod.Quantity)) {
        return toast.error(`Not enough stock for ${item.name}. (Available: ${prod.Quantity})`);
      }
    }

    const tid = toast.loading("Creating invoice...");
    try {
      await api.post("/invoice", { ...data, total, vatTotal, taxTotal, grandTotal });
      toast.success("Invoice created & Stock updated", { id: tid });
      navigate("/dashboard/invoice");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed", { id: tid });
    }
  };

  const inputCls = "w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-400 transition";
  const readonlyCls = "w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-sm text-slate-400";

  return (
    <div className="min-h-screen bg-slate-50 px-4 md:px-8 py-8 font-['Roboto']">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <button type="button" onClick={() => navigate("/dashboard/invoice")} className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition text-slate-500">
            <ArrowLeft size={16} />
          </button>
          <div className="flex-1">
            <p className="text-lg font-bold text-slate-900 font-['Montserrat']">New Invoice</p>
            <p className="text-xs text-slate-400 mt-0.5">Stock will be automatically deducted</p>
          </div>
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full border uppercase tracking-tight ${statusStyle}`}>
            {currentStatus.replace("-", " ")}
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <SectionCard icon={UserIcon} title="Customer">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 font-['Montserrat']">Select Client</label>
                <select {...register("customerName", { required: true })} onChange={handleClientSelect} className={inputCls + " cursor-pointer"}>
                  <option value="">Choose a client...</option>
                  {clients.map((c) => (<option key={c._id} value={c.name}>{c.name}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 font-['Montserrat']">Billing Email</label>
                <div className={readonlyCls}>{watch("customerEmail") || "—"}</div>
              </div>
            </div>
          </SectionCard>

          <SectionCard icon={FileText} title="Line Items" action={
            <button type="button" onClick={() => append({ name: "", quantity: 1, price: 0, vat: 0, tax: 0 })} className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition uppercase tracking-tight">
              <Plus size={12} strokeWidth={3} /> Add Item
            </button>
          }>
            <div className="grid grid-cols-12 gap-3 mb-2 px-1">
              <span className="col-span-4 text-[10px] font-bold text-slate-400 uppercase font-['Montserrat'] tracking-wider">Description</span>
              <span className="col-span-2 text-[10px] font-bold text-slate-400 uppercase font-['Montserrat'] tracking-wider text-center">Qty</span>
              <span className="col-span-3 text-[10px] font-bold text-slate-400 uppercase font-['Montserrat'] tracking-wider text-right">Price</span>
              <span className="col-span-2 text-[10px] font-bold text-slate-400 uppercase font-['Montserrat'] tracking-wider text-right">Taxes</span>
            </div>

            <div className="space-y-3">
              {fields.map((field, index) => {
                const selectedItemName = watch(`items.${index}.name`);
                const matchedProduct = inventory.find(p => p.name === selectedItemName);

                return (
                  <div key={field.id} className="grid grid-cols-12 gap-3 items-start bg-slate-50/50 rounded-xl p-3 border border-slate-100">
                    <div className="col-span-4">
                      <input
                        {...register(`items.${index}.name`)}
                        list="inventory-options"
                        placeholder="Item name..."
                        className="w-full bg-white border border-slate-200 rounded-lg text-sm px-3 py-2 outline-none focus:border-indigo-400"
                        onChange={(e) => {
                          const val = e.target.value;
                          setValue(`items.${index}.name`, val);
                          const match = inventory.find((p) => p.name === val);
                          if (match) {
                            setValue(`items.${index}.price`, match.price);
                            setValue(`items.${index}.vat`, match.vat || 0);
                            setValue(`items.${index}.tax`, match.tax || 0);
                          }
                        }}
                      />
                      {matchedProduct && (
                        <div className={`flex items-center gap-1 mt-1.5 text-[10px] font-bold uppercase ${matchedProduct.Quantity < 5 ? 'text-amber-500' : 'text-emerald-500'}`}>
                          <Info size={10} /> Available: {matchedProduct.Quantity}
                        </div>
                      )}
                    </div>

                    <div className="col-span-2">
                      <input {...register(`items.${index}.quantity`)} type="number" min="1" className="w-full text-center bg-white border border-slate-200 rounded-lg text-sm py-2 outline-none focus:border-indigo-400" />
                    </div>

                    <div className="col-span-3 relative">
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">रु</span>
                      <input {...register(`items.${index}.price`)} type="number" className="w-full text-right bg-white border border-slate-200 rounded-lg text-sm py-2 pl-6 pr-2 outline-none focus:border-indigo-400" />
                    </div>

                    <div className="col-span-2 flex gap-1">
                      <input {...register(`items.${index}.vat`)} type="number" placeholder="V" className="w-1/2 text-center bg-white border border-slate-200 rounded-lg text-[11px] py-2 outline-none focus:border-indigo-400" />
                      <input {...register(`items.${index}.tax`)} type="number" placeholder="T" className="w-1/2 text-center bg-white border border-slate-200 rounded-lg text-[11px] py-2 outline-none focus:border-indigo-400" />
                    </div>

                    <div className="col-span-1 flex justify-center pt-2">
                      <button type="button" onClick={() => remove(index)} className="p-1.5 text-slate-300 hover:text-red-400 transition">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <datalist id="inventory-options">
              {inventory.map((p) => (
                <option key={p._id} value={p.name}>
                  {p.Quantity} in stock
                </option>
              ))}
            </datalist>
          </SectionCard>

          <SectionCard icon={CreditCard} title="Payment Summary">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 font-['Montserrat']">Advance Paid</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">रु</span>
                  <input {...register("paidAmount")} type="number" className={inputCls + " pl-7 font-bold"} />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 font-['Montserrat']">Grand Total</label>
                <div className="px-3 py-2.5 bg-indigo-50 border border-indigo-100 rounded-xl text-sm font-bold text-indigo-700">रु {grandTotal.toLocaleString()}</div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-tight">
                <span>Subtotal</span>
                <span className="text-slate-800">रु {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-emerald-600 uppercase tracking-tight">
                <span>Paid</span>
                <span>− रु {paidAmount.toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                <span className="text-sm font-bold text-slate-700 uppercase">Balance Due</span>
                <span className="text-xl font-bold text-slate-900">रु {balance.toLocaleString()}</span>
              </div>
            </div>
          </SectionCard>

          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={() => navigate("/dashboard/invoice")} className="text-[12px] font-bold px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition uppercase">Cancel</button>
            <button type="submit" className="text-[12px] font-bold px-8 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition-all shadow-md uppercase tracking-wide">Confirm & Send</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInvoice;