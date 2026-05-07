import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

const VerifyOTP = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

 const onSubmit = async (data) => {
  try {
    const email = localStorage.getItem('resetEmail');
    if (!email) {
      toast.error('Email not found.');
      navigate('/register');
      return;
    }

    setLoading(true);
    const response = await axios.post('http://localhost:3000/api/auth/verify-otp', {
      email,
      otp: data.otp
    });
    
    toast.success("Email verified successfully!");

    // IF the backend returns a resetToken, go to Reset Password
    if (response.data.resetToken) {
      localStorage.setItem('resetToken', response.data.resetToken);
      navigate('/reset-password');
    } else {
      // OTHERWISE, it was a registration verification, go to Login
      localStorage.removeItem('resetEmail');
      navigate('/login');
    }
  } catch (error) {
    toast.error(error.response?.data?.msg || "Invalid OTP");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-800 px-4">
      <div className="w-full max-w-md bg-white border border-zinc-200 shadow-sm rounded-lg p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Verify OTP
          </h2>
          <p className="text-zinc-500 mt-2 text-sm">
            Enter the 6-digit code sent to your email
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* OTP Field */}
          <div className="relative">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              maxLength="6"
              {...register("otp", {
                required: "OTP is required",
                pattern: { 
                  value: /^\d{6}$/i, 
                  message: "OTP must be 6 digits"
                }
              })}
              className={`w-full px-4 py-3 rounded-lg border bg-zinc-50 outline-none transition-colors text-center text-2xl tracking-widest font-bold
              ${errors.otp ? 'border-red-500' : 'border-zinc-300 focus:border-zinc-900'}`}
            />
            {errors.otp && (
              <p className="text-red-500 text-xs mt-1">{errors.otp.message}</p>
            )}
          </div>

          <p className="text-center text-xs text-zinc-500">
            OTP expires in 10 minutes
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-zinc-900 text-white font-medium py-3 rounded-lg hover:bg-zinc-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader size={18} className="animate-spin" />}
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-8 space-y-3">
          <div className="text-center">
            <p className="text-xs text-zinc-500">
              Didn't receive OTP?{' '}
              <Link to="/forgot-password" className="text-zinc-900 font-semibold hover:underline">
                Resend
              </Link>
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Link to="/login" className="flex items-center text-sm text-zinc-600 hover:text-zinc-900">
              <ArrowLeft size={16} className="mr-2" />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
