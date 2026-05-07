import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white font-['Roboto'] text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-['Montserrat'] text-blue-800 font-black tracking-tighter text-xl uppercase">
              Invoice Y
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            <Link
              to="/login"
              className="px-7 py-4 rounded-xl text-[10px] font-bold text-white uppercase tracking-widest hover:bg-blue-700 hover:text-white transition-all font-['Montserrat'] bg-blue-800"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block px-4 py-1.5 bg-indigo-50 rounded-full mb-6">
            <p className="text-[12px] font-black uppercase tracking-[0.2em] font-['Roboto']">
              Invoicing App for Modern Brands
            </p>
          </div>
          <h1 className="text-6xl md:text-7xl font-black font-['Montserrat'] tracking-tighter uppercase leading-[0.9] mb-8">
            Get Paid <br />
            <span className="text-blue-500">Faster</span> than ever.
          </h1>
          <p className="max-w-2xl font-[Roboto] mx-auto text-base text-slate-500 font-medium leading-relaxed mb-10">
            Automate your billing, manage client relationships, and track your
            revenue growth with a minimalist interface designed for speed.
          </p>
        </div>
      </section>

      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group">
              <div className="w-14 h-14 bg-white border border-slate-100 flex items-center justify-center rounded-2xl shadow-sm mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Zap size={24} />
              </div>
              <h3 className="font-['Montserrat'] font-black uppercase tracking-tight text-lg mb-3">
                Instant Billing
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Generate and send professional PDF invoices in under 60 seconds
                with our automated engine.
              </p>
            </div>

            <div className="group">
              <div className="w-14 h-14 bg-white border border-slate-100 flex items-center justify-center rounded-2xl shadow-sm mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-['Montserrat'] font-black uppercase tracking-tight text-lg mb-3">
                Secure Payments
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                End-to-end encrypted transactions ensuring your client data and
                financial records stay private.
              </p>
            </div>

            <div className="group">
              <div className="w-14 h-14 bg-white border border-slate-100 flex items-center justify-center rounded-2xl shadow-sm mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <CreditCard size={24} />
              </div>
              <h3 className="font-['Montserrat'] font-black uppercase tracking-tight text-lg mb-3">
                Revenue Analytics
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Visual data insights to help you understand your collection
                rates and business performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-100 text-center">
        <p className="text-[12px] uppercase tracking-[0.4em] text-zinc-600 font-['Montserrat']">
          © 2026 InvoiceY. Built for Scale.Made by Ankit Sharma
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
