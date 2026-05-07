import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User } from 'lucide-react';
import toast from "react-hot-toast";
const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

 const onSubmit = async (data) => {
  try {
    setLoading(true);
    const response = await axios.post('http://localhost:3000/api/auth/register', data);
    localStorage.setItem('resetEmail', data.email); 
    toast.success(response.data.msg);
    navigate('/verify-otp');
  } catch (error) {
    toast.error(error.response?.data?.msg || "Registration failed");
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
            Create Account
          </h2>
          <p className="text-zinc-500 mt-2 text-sm">
            Start managing your invoices professionally
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          <div className="relative">
            <User className="absolute left-3 top-3.5 text-zinc-400" size={18} />
            <input
              {...register("userName", { required: "Username is required" })}
              placeholder="Username"
              className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-zinc-50 outline-none transition-colors
              ${errors.userName ? 'border-red-500' : 'border-zinc-300 focus:border-zinc-900'}`}
            />
            {errors.userName && (
              <p className="text-red-500 text-xs mt-1 font-medium">{errors.userName.message}</p>
            )}
          </div>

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
              <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>
            )}
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-zinc-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" }
              })}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-zinc-50 outline-none transition-colors
              ${errors.password ? 'border-red-500' : 'border-zinc-300 focus:border-zinc-900'}`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1 font-medium">{errors.password.message}</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-800 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 mt-2"
          >
            {loading ? "Creating..." : "Register"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-600">
          Already have an account?
          <Link to="/login" className="text-blue-700 font-semibold hover:underline ml-1">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;