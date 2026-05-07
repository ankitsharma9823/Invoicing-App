import React, { useEffect, useState } from 'react';
import { Plus, X, Pencil, Receipt, Trash2, Eye } from 'lucide-react'; // Added Eye icon
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast, { Toaster } from 'react-hot-toast';

const Invoice = () => {
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [newPaidAmount, setNewPaidAmount] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);
  const navigate = useNavigate();

  const fetchInvoices = async () => {
    try {
      const res = await api.get("/invoice");
      setInvoices(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast.error("Failed to load invoices");
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handleUpdatePayment = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      await api.patch(`/invoice/${selectedInvoice._id}/status`, { 
        paidAmount: Number(newPaidAmount) 
      });
      toast.success("Payment status updated!");
      setSelectedInvoice(null);
      fetchInvoices(); 
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-3 py-1 font-['Roboto']">
        <div className="flex flex-col">
          <p className="text-sm font-bold text-slate-900 font-['Montserrat'] uppercase tracking-tight">Delete Invoice?</p>
          <p className="text-[11px] text-zinc-700 font-medium">This action cannot be undone.</p>
        </div>
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1.5 text-[10px] font-bold text-slate-500 hover:bg-slate-100 rounded-lg transition-all uppercase tracking-widest font-['Montserrat']"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                await api.delete(`/invoice/${id}`);
                toast.success("Invoice deleted successfully");
                fetchInvoices();
              } catch (err) {
                toast.error("Delete failed");
              }
            }}
            className="px-4 py-1.5 bg-blue-700 text-white text-[10px] font-black rounded-lg hover:bg-red-700 shadow-sm transition-all uppercase tracking-widest font-['Montserrat']"
          >
            Confirm
          </button>
        </div>
      </div>
    ), {
      duration: 5000,
      style: { borderRadius: '20px', padding: '16px', minWidth: '280px' },
    });
  };

  return (
    <div className="min-h-screen bg-[#FBFBFE] px-4 md:px-10 py-12 font-['Roboto'] relative text-slate-900">
      <Toaster position="top-right" />

      {/* HEADER */}
      <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10'>
        <div>
          <h3 className="text-xl font-bold uppercase tracking-tighter text-slate-900 font-['Montserrat']">Invoices</h3>
          <p className="text-[10px] text-zinc-700 font-bold mt-1 tracking-[0.2em] uppercase">
            Financial Transaction Records ({invoices.length})
          </p>
        </div>
        <button 
          onClick={() => navigate("/dashboard/invoice/create")}
          className="bg-blue-800 hover:bg-blue-700 transition-all px-7 py-4 rounded-2xl text-white text-[10px] font-black flex items-center gap-3 shadow-2xl active:scale-95 uppercase tracking-widest font-['Montserrat']"
        > 
          <Plus size={16} strokeWidth={4}/>
          New Invoice
        </button>
      </div>

      <div className='bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden'>
        {invoices.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/50">
                <th className="px-10 py-6 text-[12px] font-medium uppercase tracking-[0.2em] text-zinc-900 font-['Montserrat']">Invoice #</th>
                <th className="px-10 py-6 text-[12px] font-medium uppercase tracking-[0.2em] text-zinc-900 font-['Montserrat']">Customer</th>
                <th className="px-10 py-6 text-[12px] font-medium uppercase tracking-[0.2em] text-zinc-900 font-['Montserrat']">Amount</th>
                <th className="px-10 py-6 text-[12px] font-medium uppercase tracking-[0.2em] text-zinc-900 font-['Montserrat']">Status</th>
                <th className="px-10 py-6 text-[12px] font-medium uppercase tracking-[0.2em] text-zinc-900 font-['Montserrat'] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {invoices.map((inv) => (
                <tr key={inv._id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-10 py-6">
                    <button 
                      onClick={() => navigate(`/dashboard/invoice/view/${inv._id}`)}
                      className="text-sm font-bold text-blue-700 hover:underline uppercase font-['Montserrat']"
                    >
                      {inv.invoiceNumber}
                    </button>
                  </td>
                  <td className="px-10 py-6">
                    <p className="text-sm font-medium text-zinc-800 uppercase">{inv.customerName}</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Balance: Rs. {inv.balanceDue.toLocaleString()}</p>
                  </td>
                  <td className="px-10 py-6 font-bold text-zinc-900 text-sm">
                    Rs. {inv.grandTotal.toLocaleString()}
                  </td>
                  <td className="px-10 py-6">
                    <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest
                      ${inv.status === 'paid' ? 'bg-emerald-50 text-emerald-600' : 
                        inv.status === 'partially-paid' ? 'bg-orange-50 text-orange-600' : 'bg-slate-100 text-slate-500'}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex justify-end gap-2">
                      {/* VIEW BUTTON - RE-ADDED HERE */}
                      <button 
                        onClick={() => navigate(`/dashboard/invoice/${inv._id}`)} 
                        className="p-3 hover:bg-white hover:shadow-xl rounded-xl text-slate-300 hover:text-blue-600 transition-all border border-transparent hover:border-slate-100"
                        title="View Invoice"
                      >
                        <Eye size={18}/>
                      </button>

                      <button 
                        onClick={() => { setSelectedInvoice(inv); setNewPaidAmount(inv.paidAmount); }} 
                        className="p-3 hover:bg-white hover:shadow-xl rounded-xl text-slate-300 hover:text-black transition-all border border-transparent hover:border-slate-100"
                        title="Update Payment"
                      >
                        <Pencil size={18}/>
                      </button>

                      <button 
                        onClick={() => handleDelete(inv._id)} 
                        className="p-3 hover:bg-white hover:shadow-xl rounded-xl text-slate-300 hover:text-red-600 transition-all border border-transparent hover:border-slate-100"
                        title="Delete"
                      >
                        <Trash2 size={18}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-20 text-center">
            <Receipt className="text-slate-200 mx-auto mb-4" size={48} />
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] font-['Montserrat']">No Records Found</p>
          </div>
        )}
      </div>

      {selectedInvoice && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-100 p-4">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-800 font-['Montserrat'] uppercase tracking-tight">Update Payment</h3>
              <button onClick={() => setSelectedInvoice(null)} className="p-2 hover:bg-white rounded-full text-slate-400"><X size={20}/></button>
            </div>
            <form onSubmit={handleUpdatePayment} className="p-10">
               <div className="mb-8">
                 <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
                   <span>INV: {selectedInvoice.invoiceNumber}</span>
                   <span>Total: Rs. {selectedInvoice.grandTotal}</span>
                 </div>
                 <label className="block text-[11px] font-black text-slate-700 uppercase tracking-widest mb-3">Amount Received</label>
                 <div className="relative">
                   <input 
                     type="number" 
                     className="w-full bg-slate-50 border-none rounded-2xl px-6 py-5 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-bold text-lg"
                     value={newPaidAmount}
                     onChange={(e) => setNewPaidAmount(e.target.value)}
                   />
                 </div>
               </div>
               <div className="flex gap-4">
                 <button type="button" onClick={() => setSelectedInvoice(null)} className="flex-1 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400">Cancel</button>
                 <button type="submit" disabled={isUpdating} className="flex-1 py-4 bg-blue-800 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg hover:bg-blue-700">
                   {isUpdating ? "Processing..." : "Save Status"}
                 </button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoice;