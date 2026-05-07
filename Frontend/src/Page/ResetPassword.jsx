import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      const email = localStorage.getItem('resetEmail');
      const resetToken = localStorage.getItem('resetToken');

      if (!email || !resetToken) {
        toast.error('Session expired. Start from forgot password.');
        navigate('/forgot-password');
        return;
      }

      setLoading(true);
      const response = await axios.post('http://localhost:3000/api/auth/reset-password', {
        email,
        resetToken,
        newPassword: data.password
      });

      toast.success(response.data.msg);
      
      // Clear localStorage
      localStorage.removeItem('resetEmail');
      localStorage.removeItem('resetToken');

      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to reset password");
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
            Create New Password
          </h2>
          <p className="text-zinc-500 mt-2 text-sm">
            Enter your new password below
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Password Field */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-zinc-400" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New password"
              {...register("password", {
                required: "Password is required",
                minLength: { 
                  value: 6, 
                  message: "Password must be at least 6 characters"
                }
              })}
              className={`w-full pl-10 pr-10 py-3 rounded-lg border bg-zinc-50 outline-none transition-colors
              ${errors.password ? 'border-red-500' : 'border-zinc-300 focus:border-zinc-900'}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-zinc-400 hover:text-zinc-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-zinc-400" size={18} />
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: value => value === password || "Passwords do not match"
              })}
              className={`w-full pl-10 pr-10 py-3 rounded-lg border bg-zinc-50 outline-none transition-colors
              ${errors.confirmPassword ? 'border-red-500' : 'border-zinc-300 focus:border-zinc-900'}`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-3.5 text-zinc-400 hover:text-zinc-600"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-zinc-900 text-white font-medium py-3 rounded-lg hover:bg-zinc-800 transition-colors disabled:opacity-50"
          >
            {loading ? "Resetting..." : "Reset Password"}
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

export default ResetPassword;
