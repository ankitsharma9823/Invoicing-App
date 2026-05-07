import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { 
  TrendingUp, 
  Users, 
  Package, 
  Plus,
  Clock, 
  ArrowUpRight, 
  CreditCard,
  PieChart as PieChartIcon 
} from "lucide-react";
import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    pendingAmount: 0,
    invoiceCount: 0,
    clientCount: 0,
    recentInvoices: [],
    pieData: [] 
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [invRes, clientRes] = await Promise.all([
          api.get("/invoice"),
          api.get("/v1/client")
        ]);
        const invoices = invRes.data || [];
        const clients = clientRes.data || [];
        const revenue = invoices.reduce((acc, inv) => acc + (inv.paidAmount || 0), 0);
        const totalValue = invoices.reduce((acc, inv) => acc + (inv.total || 0), 0);
        const pending = totalValue - revenue;
        const pieData = [
          { name: 'Clients', value: clients.length, color: '#4f46e5' },
          { name: 'Invoices', value: invoices.length, color: '#10b981' },
        ];

        setStats({
          totalRevenue: revenue,
          pendingAmount: pending,
          invoiceCount: invoices.length,
          clientCount: clients.length,
          recentInvoices: invoices.slice(0, 5),
          pieData
        });
      } catch (err) {
        console.error("Dashboard fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const statCards = [
    { label: "Total Collected", value: `RS. ${stats.totalRevenue.toLocaleString()}`, icon: <TrendingUp size={20}/>, color: "bg-emerald-500" },
    { label: "Pending Balance", value: `RS. ${stats.pendingAmount.toLocaleString()}`, icon: <Clock size={20}/>, color: "bg-orange-500" },
    { label: "Active Clients", value: stats.clientCount, icon: <Users size={20}/>, color: "bg-indigo-500" },
    { label: "Total Invoices", value: stats.invoiceCount, icon: <CreditCard size={20}/>, color: "bg-slate-900" },
  ];

  if (loading) return <div className="p-10 text-[10px] uppercase font-['Montserrat'] tracking-[0.5em] animate-pulse">Synchronizing Data...</div>;

  return (
    <div className="min-h-screen bg-zinc-100 p-8 font-['Roboto']">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-12">
          <h1 className="font-['Montserrat'] text-xl font-bold tracking-wider text-zinc-900 uppercase">
            Overview
          </h1>
          <p className="text-slate-400 text-[10px] font-[roboto] uppercase tracking-widest mt-1">Business Performance Metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCards.map((card, i) => (
            <div key={i} className="bg-white border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 text-white ${card.color} rounded-sm shadow-lg`}>
                  {card.icon}
                </div>
                <ArrowUpRight size={16} className="text-slate-200 group-hover:text-black transition-colors" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold font-['Montserrat']">{card.label}</p>
              <h2 className="text-xl font-['Roboto'] font-bold text-zinc-800 mt-1">{card.value}</h2>
            </div>
          ))}
        </div>

        {/* UPDATED ANALYTICS SECTION - Half width chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-white border border-slate-200 p-8 shadow-sm">
               <div className="flex items-center gap-2 mb-8 border-b border-slate-50 pb-4">
                  <PieChartIcon size={16} className="text-indigo-600" />
                  <h3 className="font-['Montserrat'] text-[14px] uppercase tracking-widest font-bold">Volume Breakdown</h3>
               </div>
               <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={stats.pieData}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {stats.pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Collection Rate moved here to occupy the other half */}
            <div className="bg-indigo-600 p-10 text-white flex flex-col justify-center shadow-xl">
              <p className="text-[12px] uppercase tracking-widest opacity-70 mb-2 font-bold font-['Montserrat']">Collection Rate</p>
              <h4 className="text-5xl font-black mb-6 font-['Roboto'] tracking-tighter">
                {stats.totalRevenue > 0 ? Math.round((stats.totalRevenue / (stats.totalRevenue + stats.pendingAmount)) * 100) : 0}%
              </h4>
              <div className="w-full bg-indigo-900 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-white h-full transition-all duration-1000" 
                  style={{ width: `${(stats.totalRevenue / (stats.totalRevenue + stats.pendingAmount)) * 100}%` }}
                />
              </div>
              <p className="mt-6 text-[10px] uppercase tracking-widest font-bold font-['Montserrat'] opacity-60">Revenue: RS. {stats.totalRevenue.toLocaleString()}</p>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-['Montserrat'] text-[14px] uppercase tracking-widest font-bold">Recent Invoices</h3>
              <Link to="/dashboard/invoice" className="text-[10px] text-indigo-600 hover:underline font-bold uppercase tracking-widest">View All</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[9px] uppercase tracking-widest text-slate-400">
                  <tr>
                    <th className="font-[Montserrat] px-6 py-4 font-bold">Recipient</th>
                    <th className="font-[Montserrat] px-6 py-4 font-bold text-center">Status</th>
                    <th className="font-[Montserrat] px-6 py-4 font-bold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {stats.recentInvoices.map((inv) => (
                    <tr key={inv._id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <p className="text-[12px] font-bold text-slate-900 uppercase tracking-tight font-['Roboto']">{inv.customerName}</p>
                        <p className="text-[10px] text-slate-400 italic">#{inv._id.slice(-6)}</p>
                      </td>
                      <td className="px-6 py-4 font-[Roboto] text-center">
                        <span className={`text-[8px] uppercase tracking-wider px-3 py-1 rounded-full font-bold border ${
                          inv.status === 'paid' ? 'border-emerald-100 text-emerald-600 bg-emerald-50' : 
                          inv.status === 'partially-paid' ? 'border-orange-100 text-orange-600 bg-orange-50' : 
                          'border-slate-200 text-slate-400 bg-slate-50'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-xs font-['Roboto'] text-black">
                        RS. {inv.total?.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-black p-8 text-white shadow-xl">
              <h3 className="font-['Montserrat'] text-[14px] uppercase tracking-[0.3em] mb-6 opacity-60">Quick Actions</h3>
              <div className="flex flex-col gap-4 font-['Montserrat']">
                <Link to="/dashboard/invoice/create" className="flex items-center justify-between group border-b border-white/10 pb-4">
                  <span className="text-[12px] font-[Roboto] tracking-widest uppercase font-bold">New Invoice</span>
                  <Plus size={16} className="group-hover:rotate-90 transition-transform"/>
                </Link>
                <Link to="/dashboard/products" className="flex items-center justify-between group border-b border-white/10 pb-4">
                  <span className="text-[12px] font-[Roboto] tracking-widest uppercase font-bold">Inventory</span>
                  <Package size={16} />
                </Link>
                <Link to="/dashboard/users/create" className="flex items-center justify-between group">
                  <span className="text-[12px] font-[Roboto] tracking-widest uppercase font-bold">Add Client</span>
                  <Users size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;