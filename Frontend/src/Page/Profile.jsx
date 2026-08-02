import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Upload, Building2, Save, ArrowLeft, Camera, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const Profile = () => {
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { businessName: '', address: '' }
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/v1/business');
        console.log("PROFILE FETCHED:", res.data);
        const { businessName, address, logoUrl } = res.data;
        reset({ businessName, address });
        if (logoUrl) setLogoPreview(logoUrl);
      } catch (err) {
        console.error("FETCH ERROR:", err.response?.data || err.message);
        toast.error("Failed to load profile");
      }
    };
    fetchProfile();
  }, [reset]);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    setSaving(true);
    const loadingToast = toast.loading("Updating your brand...");
    try {
      let finalLogoUrl = logoPreview;
      let finalPublicId = "";

      if (logoFile) {
        const cloudinaryData = new FormData();
        cloudinaryData.append("file", logoFile);
        cloudinaryData.append("upload_preset", "Invoice");
        const uploadRes = await fetch(
          "https://api.cloudinary.com/v1_1/drkccsryi/image/upload",
          { method: "POST", body: cloudinaryData }
        );
        const uploadedImage = await uploadRes.json();
        finalLogoUrl = uploadedImage.secure_url;
        finalPublicId = uploadedImage.public_id;
      }
      const payload = { ...data, logoUrl: finalLogoUrl, logoPublicId: finalPublicId };
      console.log("SENDING PAYLOAD:", payload);
      const image = await api.patch('/v1/business', payload);
      console.log("Updated profile:", image);
      toast.success("Profile synchronized successfully", { id: loadingToast });
      navigate('/dashboard/setting'); 
    } catch (err) {
      console.error("PROFILE UPDATE ERROR:", err.response?.data || err.message);
      toast.error(err.response?.data?.msg || "Failed to update brand information", { id: loadingToast });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] px-6 md:px-12 py-10 font-['Roboto'] text-slate-900">
      <div className="max-w-4xl mx-auto">
        
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('/dashboard/setting')}
              className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-500 hover:text-indigo-600 transition-all text-slate-400 shadow-sm"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#0f172a] font-['Montserrat']">Brand Settings</h2>
              <p className="text-sm text-zinc-600 font-medium mt-1">Configure your business identity and logo</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <Building2 size={18} className="text-indigo-600" />
                <h3 className="font-bold text-slate-500 uppercase text-[10px] tracking-[0.2em] font-['Montserrat']">Profile Details</h3>
              </div>
              <div className="flex items-center gap-2 text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                <CheckCircle2 size={12} />
                <span className="text-[10px] font-bold uppercase font-['Montserrat']">Verified Account</span>
              </div>
            </div>

            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-12">

                {/* Logo Section */}
                <div className="flex flex-col items-center gap-4 shrink-0">
                  <div className="relative group">
                    <div className="w-32 h-32 rounded-4xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden group-hover:border-indigo-400 transition-all duration-300">
                      {logoPreview ? (
                        <img src={logoPreview} alt="Preview" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      ) : (
                        <div className="text-center p-4">
                            <Upload size={28} className="text-slate-300 mx-auto mb-2" />
                            <span className="text-[10px] font-bold text-slate-400 uppercase font-['Montserrat']">Upload</span>
                        </div>
                      )}
                    </div>
                    <label className="absolute -bottom-2 -right-2 w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center cursor-pointer shadow-lg hover:bg-indigo-700 hover:scale-110 transition-all border-4 border-white">
                      <Camera size={16} />
                      <input type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
                    </label>
                  </div>
                  <div className="text-center">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-['Montserrat']">Business Logo</p>
                    <p className="text-[9px] text-slate-300 mt-1 italic">PNG, JPG up to 5MB</p>
                  </div>
                </div>

                {/* Fields Section */}
                <div className="flex-1 space-y-8">
                  <FormField label="Legal Business Name">
                    <input
                      {...register("businessName")}
                      type="text"
                      placeholder="e.g. Acme Studio Inc."
                      className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all text-sm font-medium bg-white font-['Roboto']"
                    />
                  </FormField>

                  <FormField label="Registered Office Address">
                    <textarea
                      {...register("address")}
                      rows="4"
                      placeholder="Suite 101, Business District..."
                      className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all text-sm font-medium bg-white resize-none font-['Roboto'] leading-relaxed"
                    />
                  </FormField>
                </div>
              </div>
            </div>

            {/* --- ACTION FOOTER --- */}
            <div className="px-8 py-8 bg-slate-50/50 border-t border-slate-100 flex flex-col md:flex-row items-center justify-end gap-4">
               <button
                type="button"
                onClick={() => navigate('/dashboard/setting')}
                className="w-full md:w-auto px-8 py-3.5 border border-slate-200 text-slate-500 rounded-xl text-xs font-bold hover:bg-white hover:text-slate-700 transition-all font-['Montserrat'] uppercase tracking-widest"
              >
                Discard
              </button>
              <button
                type="submit"
                onClick={() => console.log("SAVE BUTTON CLICKED")}
                disabled={saving}
                className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-3.5 bg-[#6366f1] text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-200 hover:bg-[#4f46e5] active:scale-[0.98] transition-all disabled:opacity-60 font-['Montserrat'] uppercase tracking-widest"
              >
                {saving ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : <Save size={16} />}
                {saving ? 'Synchronizing' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const FormField = ({ label, children }) => (
  <div className="space-y-3">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] font-['Montserrat'] ml-1">
      {label}
    </label>
    {children}
  </div>
);

export default Profile;