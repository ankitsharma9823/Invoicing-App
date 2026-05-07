import React, { useState } from "react";
import { Trash2, Eye, Search, AlertCircle, Download, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";

const InvoiceTable = ({ invoices = [], setInvoices }) => { 
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredInvoices = (invoices || []).filter((inv) => {
    const customer = inv.customerName?.toLowerCase() || "";
    const invNum = inv.invoiceNumber?.toLowerCase() || "";
    const search = searchTerm.toLowerCase();
    return customer.includes(search) || invNum.includes(search);
  });

  const executeDelete = async (id) => {
    const toastId = toast.loading("Deleting invoice...");
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/invoice/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInvoices(invoices.filter((inv) => inv._id !== id));
      toast.success("Invoice deleted successfully", { id: toastId });
    } catch (error) {
      toast.error("Failed to delete invoice", { id: toastId });
    }
  };

  const confirmDelete = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-4 p-1 font-['Roboto']">
        <div className="flex items-start gap-3 text-sm">
          <AlertCircle className="text-red-600" size={20} />
          <div>
            <h3 className="font-bold text-slate-900 font-['Montserrat']">Delete Invoice?</h3>
            <p className="text-slate-500">This action cannot be undone.</p>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button onClick={() => toast.dismiss(t.id)} className="px-3 py-1.5 text-xs font-semibold text-slate-600 font-['Montserrat'] uppercase tracking-wider">Cancel</button>
          <button onClick={() => { toast.dismiss(t.id); executeDelete(id); }} className="px-3 py-1.5 text-xs font-semibold bg-red-600 text-white rounded-lg font-['Montserrat'] uppercase tracking-wider">Delete</button>
        </div>
      </div>
    ), { position: "top-right" });
  };

  const getStatusStyle = (status) => {
    switch (status?.toUpperCase()) {
      case 'PAID': 
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'PARTIALLY-PAID': 
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'UNPAID': 
        return 'bg-rose-50 text-rose-600 border-rose-100';
      default: 
        return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  return (
    <div className="space-y-6 font-['Roboto']">
      {/* Search + Status Dropdown */}
      <div className="flex items-center gap-3 w-full">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search invoices..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-indigo-200 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all bg-white text-sm font-['Roboto']"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="relative">
          <select className="appearance-none pl-4 pr-10 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-600 outline-none cursor-default shadow-sm min-w-[140px] font-['Montserrat'] font-bold">
            <option>All Status</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Overdue</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-500 font-['Montserrat'] tracking-[0.1em] text-left">Invoice #</th>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-500 font-['Montserrat'] tracking-[0.1em] text-left">Client</th>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-500 font-['Montserrat'] tracking-[0.1em] text-left">Date</th>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-500 font-['Montserrat'] tracking-[0.1em] text-center">Status</th>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-500 font-['Montserrat'] tracking-[0.1em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredInvoices.map((inv) => (
                <tr key={inv._id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-slate-900 font-['Montserrat']">{inv.invoiceNumber || "INV-000"}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-['Roboto'] font-medium">{inv.customerName}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-['Roboto']">{new Date(inv.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border font-['Montserrat'] ${getStatusStyle(inv.status)}`}>
                      {inv.status || "Pending"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => navigate(`/dashboard/invoice/${inv._id}`)} className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg">
                        <Eye size={16} />
                      </button>
                      <button onClick={() => confirmDelete(inv._id)} className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTable;