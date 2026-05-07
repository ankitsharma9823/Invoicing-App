import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MoreHorizontal, Eye, Edit2, Trash2 } from "lucide-react";

const InvoiceRow = ({ invoice, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const isPaid = invoice.status === "paid";

  return (
    <tr className="group border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
      <td className="py-4 px-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
            {invoice.customerName?.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm text-gray-900">{invoice.customerName}</span>
            <span className="text-[11px] text-gray-400 font-medium tracking-tight">{invoice.customerEmail}</span>
          </div>
        </div>
      </td>

      {/* Reference */}
      <td className="py-4 px-6">
        <span className="font-mono text-[10px] font-black text-gray-300 tracking-widest uppercase">
          #{invoice._id?.slice(-6)}
        </span>
      </td>

      {/* Status */}
      <td className="py-4 px-6">
        <div className="flex items-center gap-2">
          <div className={`h-1.5 w-1.5 rounded-full ${isPaid ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-amber-400"}`} />
          <span className={`text-[11px] font-black uppercase tracking-wider ${isPaid ? "text-emerald-700" : "text-amber-700"}`}>
            {isPaid ? "Generated" : "Pending"}
          </span>
        </div>
      </td>

      {/* Value */}
      <td className="py-4 px-6">
        <span className="text-sm font-black text-gray-900">
          Rs {invoice.total?.toLocaleString()}
        </span>
      </td>

      {/* Actions (3-Dot Menu) */}
      <td className="py-4 px-6 text-right relative">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-white border border-transparent hover:border-gray-200 rounded-xl transition-all text-gray-400 hover:text-black"
        >
          <MoreHorizontal size={18} />
        </button>

        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <div className="absolute right-12 top-10 w-44 bg-white border border-gray-100 rounded-2xl shadow-2xl z-20 py-2 animate-in fade-in zoom-in duration-100">
              <button 
                onClick={() => { navigate(`/invoice/${invoice._id}`); setIsOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2 text-[11px] font-black uppercase text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Eye size={14} /> View Record
              </button>
              <button 
                onClick={() => { navigate(`/invoice/edit/${invoice._id}`); setIsOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2 text-[11px] font-black uppercase text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Edit2 size={14} /> Update
              </button>
              <div className="h-px bg-gray-50 my-1" />
              <button 
                onClick={() => { onDelete?.(invoice._id); setIsOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2 text-[11px] font-black uppercase text-red-500 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </>
        )}
      </td>
    </tr>
  );
};

export default InvoiceRow;