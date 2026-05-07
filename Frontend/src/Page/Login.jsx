import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowLeft } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await axios.post('http://localhost:3000/api/auth/login', data);
      localStorage.setItem('token', response.data.token);
      console.log("jj",response.data)
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.msg || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };
  const handleBack = () => {
    setTimeout(() => {
      
      navigate('/');
    }, 100);
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-800 px-4">
      
      <div className="w-full max-w-md bg-white border border-zinc-200 shadow-sm rounded-lg p-8">
      <div>
        <button 
        onClick={handleBack}
        className='flex items-center gap-2 font-medium py-2 text-zinc-700'>< ArrowLeft />Home</button> 
      </div>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Welcome Back
          </h2>
          <p className="text-zinc-500 mt-2 text-sm">
            Please enter your details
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

          {/* Password Field */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-zinc-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              {...register("password", {
                required: "Password is required"
              })}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-zinc-50 outline-none transition-colors
              ${errors.password ? 'border-red-500' : 'border-zinc-300 focus:border-zinc-900'}`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Forgot Password Link */}
          <div className="text-right">
            <Link to="/forgot-password" className="text-xs text-zinc-600 hover:text-zinc-900 font-medium">
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-800 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Footer Link */}
        <p className="mt-8 text-center text-sm text-zinc-600">
          New here?
          <Link to="/register" className="text-blue-700 font-semibold hover:underline ml-1">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;