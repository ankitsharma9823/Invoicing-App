import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await axios.post('http://localhost:3000/api/auth/forgot-password', {
        email: data.email
      });
      toast.success(response.data.msg);
      localStorage.setItem('resetEmail', data.email);
      navigate('/verify-otp');
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to send OTP");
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
            Reset Password
          </h2>
          <p className="text-zinc-500 mt-2 text-sm">
            Enter your email to receive an OTP
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Email Field */}
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-zinc-400" size={18} />
            <input
              type="email"
              placeholder="Email address"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
              })}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-zinc-50 outline-none transition-colors
              ${errors.email ? 'border-red-500' : 'border-zinc-300 focus:border-zinc-900'}`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-zinc-900 text-white font-medium py-3 rounded-lg hover:bg-zinc-800 transition-colors disabled:opacity-50"
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 flex items-center justify-center">
          <Link to="/login" className="flex items-center text-sm text-zinc-600 hover:text-zinc-900">
            <ArrowLeft size={16} className="mr-2" />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
