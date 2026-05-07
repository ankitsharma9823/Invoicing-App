import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, AlertTriangle, CheckCircle, Camera, Lock, User, MapPin, Mail } from 'lucide-react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const Setting = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/v1/business');
        setProfileData(res.data);
      } catch (err) {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center font-['Montserrat']">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] font-bold">Synchronizing...</p>
        </div>
      </div>
    );
  }

  const allFilled = profileData?.businessName && profileData?.businessEmail && profileData?.address;

  return (
    <div className="min-h-screen bg-[#F8F9FB] px-6 md:px-12 py-12 text-[#1e293b] font-['Roboto']">
      <div className="max-w-3xl mx-auto">

        <div className="mb-10">
          <h1 className="text-xl font-bold text-[#0f172a] font-['Montserrat'] tracking-tight">Settings</h1>
          <p className="text-slate-500 text-[14px] mt-1 font-medium">Manage your organization's digital identity</p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
          <div className="p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 bg-linear-to-r from-white to-slate-50/50">
            <div className="relative group shrink-0">
              <div className="w-24 h-24 rounded-4xl bg-slate-900 flex items-center justify-center overflow-hidden shadow-2xl border-4 border-white transition-transform duration-500 group-hover:scale-105">
                {profileData?.logoUrl ? (
                  <img src={profileData.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl font-black text-white font-['Montserrat']">
                    {profileData?.businessName?.charAt(0).toUpperCase() || 'B'}
                  </span>
                )}
              </div>
              <button 
                onClick={() => navigate('/dashboard/profile')}
                className="absolute -bottom-1 -right-1 w-9 h-9 bg-indigo-600 text-white rounded-2xl flex items-center justify-center hover:bg-indigo-700 transition-all shadow-lg border-2 border-white"
              >
                <Camera size={16} />
              </button>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-[#0f172a] font-['Montserrat']">
                {profileData?.businessName || "Set Business Name"}
              </h2>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
                <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                  <Mail size={14} className="text-indigo-500" />
                  {profileData?.businessEmail}
                </div>
                {profileData?.address && (
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                    <MapPin size={14} className="text-indigo-500" />
                    {profileData.address.substring(0, 20)}...
                  </div>
                )}
              </div>
            </div>

            <div className="shrink-0">
                {!allFilled ? (
                  <span className="px-4 py-2 bg-amber-50 text-amber-600 rounded-xl text-[10px] font-bold uppercase tracking-wider border border-amber-100 flex items-center gap-2">
                    <AlertTriangle size={12} /> Incomplete
                  </span>
                ) : (
                  <span className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-bold uppercase tracking-wider border border-emerald-100 flex items-center gap-2">
                    <CheckCircle size={12} /> Complete
                  </span>
                )}
            </div>
          </div>

          {/* --- SETTINGS NAVIGATION LIST --- */}
          <div className="border-t border-slate-100">
            <div className="px-8 py-5 bg-slate-50/30">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] font-['Montserrat']">Business Identity</p>
            </div>

            <SettingsItem 
              icon={<User size={18} />}
              label="Legal Name"
              value={profileData?.businessName}
              onClick={() => navigate('/dashboard/profile')}
            />

            <div className="w-full px-8 py-5 flex items-center justify-between border-b border-slate-50 group">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-slate-100 text-slate-400">
                  <Mail size={18} />
                </div>
                <span className="text-sm font-bold text-slate-600 font-['Montserrat'] tracking-tight">Email Address</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-400">{profileData?.businessEmail}</span>
                <Lock size={14} className="text-slate-300" />
              </div>
            </div>

            <SettingsItem 
              icon={<MapPin size={18} />}
              label="Physical Address"
              value={profileData?.address}
              onClick={() => navigate('/dashboard/profile')}
              isLast
            />
          </div>
        </div>

        <div className="flex justify-between items-center px-2">
          <p className="text-xs text-slate-400 font-medium italic">
            Last profile update: {new Date(profileData?.updatedAt).toLocaleDateString()}
          </p>
          <button
            onClick={() => navigate('/dashboard/profile')}
            className="flex items-center gap-2 bg-[#6366f1] hover:bg-[#4f46e5] text-white px-8 py-3.5 rounded-2xl text-xs font-bold transition-all shadow-lg shadow-indigo-200 font-['Montserrat'] uppercase tracking-widest active:scale-95"
          >
            Edit Brand Information
          </button>
        </div>
      </div>
    </div>
  );
};

const SettingsItem = ({ icon, label, value, onClick, isLast }) => (
  <button
    onClick={onClick}
    className={`w-full px-8 py-5 flex items-center justify-between hover:bg-slate-50/80 transition-all group ${!isLast ? 'border-b border-slate-50' : ''}`}
  >
    <div className="flex items-center gap-4">
      <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <span className="text-sm font-bold text-[#1e293b] font-['Montserrat'] tracking-tight">{label}</span>
    </div>
    <div className="flex items-center gap-3">
      <span className={`text-sm font-medium ${value ? 'text-slate-500' : 'text-amber-400 italic'}`}>
        {value || 'Not configured'}
      </span>
      <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
    </div>
  </button>
);

export default Setting;