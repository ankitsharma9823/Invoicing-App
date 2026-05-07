import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form'; // Import React Hook Form
import { User as UserIcon, Mail, Phone, Building2, MapPin, ArrowLeft, Plus } from 'lucide-react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const ClientForm = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      businessName: '',
      address: ''
    }
  });

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      await api.post('/v1/client', data);
      toast.success("Client added successfully!");
      navigate('/dashboard/users'); 
    } catch (err) {
        console.error("Server Response Error:", err.response?.data);
      toast.error(err.response?.data?.message || "Failed to add client");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFBFE] px-4 md:px-10 py-8">
      <div className="max-w-lg mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            type="button"
            onClick={() => navigate("/dashboard/users")}
            className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 transition-all active:scale-95"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h3 className="text-3xl font-black tracking-tighter text-slate-900">New Client</h3>
            <p className="text-sm text-slate-400 font-medium mt-0.5">Add a new business contact</p>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-50 flex items-center gap-3 bg-slate-50/30">
            <div className="p-2 bg-indigo-50 rounded-xl">
              <UserIcon size={17} className="text-indigo-600" />
            </div>
            <h4 className="font-black text-slate-600 uppercase text-[10px] tracking-[0.2em]">Client Information</h4>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-5">
            
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Full Name *</label>
              <input
                {...register("name", { required: "Name is required" })}
                placeholder="John Doe"
                className={`w-full px-5 py-3.5 rounded-2xl border ${errors.name ? 'border-red-400' : 'border-slate-200'} focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none text-sm font-medium transition-all`}
              />
              {errors.name && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Email Address *</label>
              <div className="relative">
                <Mail size={15} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" />
                <input
                  type="email"
                  {...register("email", { 
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                  })}
                  placeholder="john@example.com"
                  className={`w-full pl-12 pr-5 py-3.5 rounded-2xl border ${errors.email ? 'border-red-400' : 'border-slate-200'} focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none text-sm font-medium transition-all`}
                />
              </div>
              {errors.email && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.email.message}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Phone Number</label>
              <div className="relative">
                <Phone size={15} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" />
                <input
                  {...register("phone",{
                    required:true,
                    min:{value:10,message:"Please Enter Valid Phone Number"}
                  })}
                  placeholder="+977 9800000000"
                  className="w-full pl-12 pr-5 py-3.5 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none text-sm font-medium transition-all"
                />
              </div>
              {errors.phone && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.phone.message}</p>}
            </div>

            {/* Business Name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Business Name</label>
              <div className="relative">
                <Building2 size={15} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" />
                <input
                  {...register("businessName")}
                  placeholder="e.g. Gokyo Bistro"
                  className="w-full pl-12 pr-5 py-3.5 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none text-sm font-medium transition-all"
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Address</label>
              <div className="relative">
                <MapPin size={15} className="absolute left-5 top-4 text-slate-300" />
                <textarea
                  {...register("address",{ required: "Address is required" })}
                  rows={3}
                  placeholder="Chipledhunga, Pokhara"
                  className="w-full pl-12 pr-5 py-4 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none text-sm font-medium transition-all resize-none"
                />
              </div>
              {errors.address && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.address.message}</p>}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard/users')}
                className="flex-1 py-4 rounded-2xl border border-slate-200 text-slate-600 text-sm font-bold hover:bg-slate-50 transition-all active:scale-95"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 py-4 rounded-2xl bg-slate-900 text-white text-sm font-black hover:bg-indigo-600 transition-all active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2 shadow-xl shadow-slate-100"
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><Plus size={16} strokeWidth={3} /> Save Client</>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClientForm;