import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const EditClient = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Initialize all fields from your Schema
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    businessName: ''
  });

  //  Fetch data on component mount
  useEffect(() => {
    const fetchClient = async () => {
      try {
        const res = await api.get(`/v1/client/${id}`);
        setFormData({
          name: res.data.name || '',
          email: res.data.email || '',
          phone: res.data.phone || '',
          address: res.data.address || '',
          businessName: res.data.businessName || ''
        });
      } catch (err) {
        toast.error("Could not load client details");
        console.error(err);
      }
    };
    fetchClient();
  }, [id]);

  // 2. Handle update submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Updating client...");
    try {
      await api.put(`/v1/client/${id}`, formData);
      toast.success("Client updated successfully", { id: loadingToast });
      navigate('/dashboard/users');
    } catch (err) {
      toast.error(err.response?.data?.msg || "Update failed", { id: loadingToast });
    }
  };

  return (
    <div className="p-4 md:p-10 bg-[#FBFBFE] min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="mb-8">
          <h2 className="text-3xl font-black tracking-tighter text-slate-900">Edit Client</h2>
          <p className="text-slate-500 text-sm font-medium">Update the information for this relationship.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 ml-1">Client Name</label>
            <input 
              type="text" required
              className="p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm font-bold transition-all"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 ml-1">Email Address</label>
            <input 
              type="email" required
              className="p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm font-bold transition-all"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 ml-1">Phone Number</label>
            <input 
              type="text" required
              className="p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm font-bold transition-all"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          {/* Business Name */}
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 ml-1">Business Name (Optional)</label>
            <input 
              type="text"
              className="p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm font-bold transition-all"
              value={formData.businessName}
              onChange={(e) => setFormData({...formData, businessName: e.target.value})}
            />
          </div>

          {/* Address */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 ml-1">Physical Address</label>
            <textarea 
              required rows="3"
              className="p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm font-bold transition-all resize-none"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
          </div>

          <div className="md:col-span-2 flex gap-3 mt-4">
            <button 
              type="button" 
              onClick={() => navigate('/dashboard/users')}
              className="flex-1 bg-slate-100 text-slate-600 p-4 rounded-2xl font-black hover:bg-slate-200 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="flex-[2] bg-indigo-600 text-white p-4 rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditClient;