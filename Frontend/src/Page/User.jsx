import React, { useEffect, useState } from 'react';
import { Plus, Search, UserIcon, Trash2, UserPen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await api.get("/v1/client");
        setClients(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Fetch failed", err);
      }
    };
    fetchClients();
  }, []);

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const executeDelete = async (id) => {
    try {
      const response = await api.delete(`/v1/client/${id}`);
      setClients(clients.filter(client => client._id !== id));
      toast.success(response.data.msg || "Client deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const handleDelete = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-3 py-1 font-['Roboto']">
        <div className="flex flex-col">
          <p className="text-sm font-bold text-slate-900 font-['Montserrat'] uppercase tracking-tight">Delete Client?</p>
          <p className="text-[11px] text-zinc-700 font-medium">This action cannot be undone.</p>
        </div>
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1.5 text-[10px] font-bold text-slate-500 hover:bg-slate-100 rounded-lg transition-all uppercase tracking-widest font-['Montserrat']"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              await executeDelete(id);
            }}
            className="px-4 py-1.5 bg-blue-700 text-white text-[10px] font-black rounded-lg hover:bg-red-700 shadow-sm transition-all uppercase tracking-widest font-['Montserrat']"
          >
            Confirm
          </button>
        </div>
      </div>
    ), {
      duration: 5000,
      position: 'top-right',
      style: {
        borderRadius: '20px',
        background: '#fff',
        border: '1px solid #f1f5f9',
        padding: '16px',
        minWidth: '280px'
      },
    });
  };

  const handleEdit = (id) => {
    navigate(`/dashboard/users/edit/${id}`);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFE] px-4 md:px-10 py-12 text-slate-900 font-['Roboto']">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 px-2">
        <div>
          <h3 className="text-xl tracking-tighter text-slate-900 font-['Montserrat'] font-bold uppercase">Clients</h3>
          <p className="text-[10px] text-zinc-700 font-bold mt-1 tracking-[0.2em] uppercase font-['Roboto']">
            Directory of business relationships
          </p>
        </div>
        <button
          onClick={() => navigate("/dashboard/users/create")}
          className="bg-blue-800 hover:bg-blue-700 transition-all px-7 py-4 rounded-2xl text-white text-[10px] font-black flex items-center gap-3 shadow-2xl active:scale-95 uppercase tracking-widest font-['Montserrat']"
        >
          <Plus size={16} strokeWidth={4} />
          Add Client
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-[2rem] border border-slate-100 p-5 mb-8 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <input
            type="text" 
            placeholder="FILTER BY NAME OR EMAIL..."
            className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-indigo-500/10 outline-none text-[11px] font-bold tracking-widest uppercase transition-all font-['Montserrat'] placeholder:text-slate-300"
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-50 bg-slate-50/50">
              <th className="px-10 py-6 text-[12px] font-medium uppercase tracking-[0.2em] text-zinc-900 font-['Montserrat']">Client Identity</th>
              <th className="px-10 py-6 text-[12px] font-medium uppercase tracking-[0.2em] text-zinc-900 font-['Montserrat'] hidden md:table-cell">Communication</th>
              <th className="px-10 py-6 text-[12px] font-medium uppercase tracking-[0.2em] text-zinc-900 font-['Montserrat'] text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredClients.map((client) => (
              <tr key={client._id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-10 py-6">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                      <UserIcon size={15} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-800 uppercase font-['Roboto']">{client.name}</p>
                      <p className="text-[10px] text-zinc-700 font-bold uppercase tracking-widest mt-0.5">{client.businessName || 'Freelancer / Individual'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-10 py-6 hidden md:table-cell">
                  <span className="text-[12px] font-[Roboto] font-medium text-zinc-800 lowercase">{client.email}</span>
                </td>
                <td className="px-10 py-6">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => handleEdit(client._id)} 
                      className="p-3 hover:bg-white hover:shadow-xl rounded-xl text-slate-300 hover:text-black transition-all active:scale-90 border border-transparent hover:border-slate-100"
                    >
                      <UserPen size={18}/>
                    </button>
                    <button 
                      onClick={() => handleDelete(client._id)} 
                      className="p-3 hover:bg-white hover:shadow-xl rounded-xl text-slate-300 hover:text-red-600 transition-all active:scale-90 border border-transparent hover:border-slate-100"
                    >
                      <Trash2 size={18}/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredClients.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] font-['Montserrat']">No Records Found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Clients;