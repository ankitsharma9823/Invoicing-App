import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Printer } from "lucide-react";
import api from "../api/axios";

// This imports from your component folder
import { ModernTemplate, ClassicTemplate } from "../Component/Templates/InvoiceTemplate";

const ViewInvoice = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTemplate, setActiveTemplate] = useState("modern");

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const res = await api.get(`/invoice/${id}`);
        setInvoice(res.data?.invoice || res.data);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoice();
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center font-black">LOADING...</div>;
  if (!invoice) return <div className="h-screen flex items-center justify-center text-red-500 font-black">INVOICE NOT FOUND</div>;

  const totals = {
    subtotal: invoice.total || 0,
    vatTotal: invoice.vatTotal || 0,
    taxTotal: invoice.taxTotal || 0,
    grandTotal: invoice.grandTotal || 0,
    balanceDue: invoice.balanceDue || 0
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 print:bg-white print:p-0">
      <style>{`
        @media print {
          /* Hide the scrollbar entirely and ensure body expands */
          html, body {
            height: auto !important;
            overflow: visible !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          /* Hide the scrollbar UI element in Chrome/Safari/Edge */
          ::-webkit-scrollbar {
            display: none !important;
          }

          .print-hidden { 
            display: none !important; 
          }
          
          #invoice-sheet { 
            box-shadow: none !important; 
            width: 100% !important; 
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            height: auto !important;
          }

          @page {
            size: auto;
            margin: 0mm;
          }
        }
      `}</style>

      {/* Control Panel */}
      <div className="max-w-4xl mx-auto flex justify-between items-center mb-10 print-hidden bg-white p-6 rounded-3xl border border-slate-100">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-black transition-colors">
          <ArrowLeft size={16} /> BACK
        </button>

        <div className="flex bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setActiveTemplate("modern")} className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${activeTemplate === 'modern' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>Modern</button>
            <button onClick={() => setActiveTemplate("classic")} className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${activeTemplate === 'classic' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>Classic</button>
        </div>

        <button onClick={() => window.print()} className="bg-slate-900 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black transition-colors">
          <Printer size={16} /> PRINT
        </button>
      </div>

      <div 
        id="invoice-sheet" 
        className="max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden print:overflow-visible print:h-auto transition-all duration-300"
      >
        {activeTemplate === "modern" ? (
          <ModernTemplate invoice={invoice} totals={totals} />
        ) : (
          <ClassicTemplate invoice={invoice} totals={totals} />
        )}
      </div>
    </div>
  );
};

export default ViewInvoice;