import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { Trash2, X, Plus, Package } from "lucide-react";
import toast from "react-hot-toast";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  const [formData, setFormData] = useState({ 
    name: "", 
    price: "", 
    vat: "", 
    tax: "", 
    description: "", 
    unit: "", 
    category: "",
    Quantity: ""
  });

  const fetchProducts = async () => {
    try {
      const res = await api.get("/v1/products");
      setProducts(res.data.product || res.data || []);
    } catch (err) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("FORM SUBMITTED WITH DATA:", formData);
    const loadingToast = toast.loading("Saving product...");
    try {
      console.log("SENDING TO: /v1/products");
      const response = await api.post("/v1/products", formData);
      console.log("PRODUCT CREATED RESPONSE:", response.data);
      toast.success("Product created successfully", { id: loadingToast });
      setShowModal(false);
      setFormData({ name: "", price: "", vat: "", tax: "", description: "", unit: "", category: "", Quantity: "" });
      fetchProducts();
    } catch (err) {
      console.error("PRODUCT CREATION ERROR:", err.response?.data || err.message);
      toast.error(err.response?.data?.msg || "Failed to save product", { id: loadingToast });
    }
  };

  const executeDelete = async (id) => {
    try {
      await api.delete(`/v1/products/${id}`);
      toast.success("Product removed");
      fetchProducts();
    } catch (err) {
      toast.error("Error deleting product");
    }
  };

  const handleDelete = (id, productName) => {
    toast((t) => (
      <div className="flex flex-col gap-3 py-1 font-['Roboto']">
        <div>
          <p className="text-sm font-bold text-zinc-900 font-['Montserrat'] uppercase tracking-tight">Delete {productName}?</p>
          <p className="text-[11px] text-slate-500 font-medium">This action cannot be undone.</p>
        </div>
        <div className="flex gap-2 justify-end">
          <button onClick={() => toast.dismiss(t.id)} className="px-3 py-1.5 text-[10px] font-bold text-slate-500 hover:bg-slate-100 rounded-lg transition-all font-['Montserrat']">
            Cancel
          </button>
          <button onClick={async () => { toast.dismiss(t.id); await executeDelete(id); }} className="px-3 py-1.5 bg-blue-600 text-white text-[10px] font-bold rounded-lg hover:bg-blue-700 shadow-sm transition-all font-['Montserrat']">
            Confirm Delete
          </button>
        </div>
      </div>
    ), { duration: 5000, position: 'top-right', style: { borderRadius: '20px', background: '#fff', border: '1px solid #f1f5f9', padding: '16px', minWidth: '280px' } });
  };

  return (
    <div className="min-h-screen p-6 md:p-10 font-['Roboto'] text-[#1e293b]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between flex-wrap items-start mb-10">
          <div>
            <h1 className="text-xl font-bold font-['Montserrat'] text-[#0f172a]">Products & Services</h1>
            <p className="text-[#64748b] text-[12px] mt-1 font-medium font-['Roboto']">Manage your inventory and catalog</p>
          </div>
          <button onClick={() => setShowModal(true)} className="bg-blue-800 hover:bg-blue-700 text-white px-6 py-4 rounded-lg text-[12px] font-bold flex items-center gap-2 transition-all shadow-sm font-['Montserrat']">
            <Plus size={18} strokeWidth={2.5} /> Add Product
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-slate-200 border-t-indigo-500 rounded-full animate-spin"></div></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p._id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all relative group">
                <div className="absolute top-5 right-5 flex gap-2">
                  <button onClick={() => handleDelete(p._id, p.name)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex flex-col h-full">
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2 pr-8">
                      <h4 className="text-lg font-bold text-[#1e293b] font-['Montserrat'] leading-tight">{p.name}</h4>
                    </div>
                    <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold uppercase mb-3`}>
                      Stock {p.Quantity || 0}
                    </div>
                  </div>
                  <div className="mt-auto pt-5 border-t border-[#f1f5f9] flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-['Montserrat'] mb-1">Price</span>
                      <span className="text-[15px] font-bold text-[#0f172a] font-['Roboto']">रु {Number(p.price).toLocaleString()}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-['Montserrat'] mb-1">Unit</span>
                      <span className="text-sm font-bold text-slate-600 font-['Roboto'] uppercase">{p.unit || 'Units'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-['Montserrat'] text-xl font-bold text-[#0f172a]">Create Product</h2>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-['Montserrat']">Product Name</label>
                  <input required placeholder="e.g. Website Design" className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 outline-none focus:border-indigo-500 text-sm" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-['Montserrat']">Price (RS.)</label>
                    <input required type="number" placeholder="0.00" className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 outline-none text-sm" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-['Montserrat']">Stock Quantity</label>
                    <input required type="number" placeholder="0" className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 outline-none text-sm" value={formData.Quantity} onChange={e => setFormData({...formData, Quantity: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-['Montserrat']">VAT (%)</label>
                    <input type="number" placeholder="0" className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 outline-none text-sm" value={formData.vat} onChange={e => setFormData({...formData, vat: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-['Montserrat']">Tax (%)</label>
                    <input type="number" placeholder="0" className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 outline-none text-sm" value={formData.tax} onChange={e => setFormData({...formData, tax: e.target.value})} />
                  </div>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all mt-4">Create Product</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;