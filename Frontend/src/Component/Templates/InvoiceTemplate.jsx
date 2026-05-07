import React from 'react';

const calculateLineTotal = (item) => {
  const base = (item.price || 0) * (item.quantity || 0);
  const vatAmount = base * ((item.vat || 0) / 100);
  const taxAmount = base * ((item.tax || 0) / 100);
  return base + vatAmount + taxAmount;
};

export const ModernTemplate = ({ invoice, totals }) => (
  <div className="max-w-4xl mx-auto bg-white min-h-264 p-12 font-sans text-[#2c3e50] print:min-h-0 print:h-auto print:p-8">
    <div className="flex justify-between items-start mb-10">
      <h1 className="text-6xl font-black tracking-tighter text-[#1a3a5a] uppercase">
        Invoice
      </h1>
      <div className="text-right flex items-center gap-3">
        <div className="text-right">
          <p className="font-bold text-sm uppercase">{invoice.businessName}</p>
          <p className="text-[10px] font-medium tracking-widest text-slate-500 uppercase">OFFICIAL PARTNER</p>
        </div>
        {invoice.logo && (
          <img src={invoice.logo} alt="Logo" className="w-12 h-12 object-contain" crossOrigin="anonymous" />
        )}
      </div>
    </div>

    {/* Info Grid */}
    <div className="grid grid-cols-2 gap-10 text-[11px] mb-8">
      <div className="space-y-1">
        <div className="flex gap-4">
          <span className="w-20 font-bold text-slate-500 uppercase">Invoice No:</span>
          <span className="font-bold">{invoice.invoiceNumber}</span>
        </div>
        <div className="flex gap-4">
          <span className="w-20 font-bold text-slate-500 uppercase">Due Date:</span>
          <span className="font-bold">{new Date(invoice.dueDate || invoice.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="flex gap-4">
          <span className="w-20 font-bold text-slate-500 uppercase">Invoice Date:</span>
          <span className="font-bold">{new Date(invoice.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-slate-500 uppercase mb-1">Invoice To:</p>
        <p className="text-base font-black text-[#1a3a5a] leading-none uppercase">{invoice.customerName}</p>
        <p className="text-slate-500 mt-1">{invoice.customerAddress}</p>
        {invoice.customerPan && <p className="font-bold text-[#1a3a5a] mt-1">PAN: {invoice.customerPan}</p>}
      </div>
    </div>

    {/* Payment Method Section */}
    <div className="border-t-2 border-[#1a3a5a] pt-4 mb-8">
      <h3 className="text-sm font-black uppercase tracking-widest mb-3 italic text-[#1a3a5a]">Payment Method</h3>
      <div className="grid grid-cols-2 text-[10px] gap-x-10 gap-y-1">
        <div className="flex justify-between border-b border-slate-100 pb-1">
          <span className="font-bold text-slate-400 uppercase">Bank Name:</span>
          <span className="font-bold text-slate-700 uppercase">{invoice.businessName} Account</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1">
          <span className="font-bold text-slate-400 uppercase">Email:</span>
          <span className="font-bold text-slate-700">{invoice.businessEmail}</span>
        </div>
      </div>
    </div>

    {/* Items Table */}
    <table className="w-full text-xs mb-8 border-collapse">
      <thead>
        <tr className="bg-[#1a3a5a] text-white uppercase text-[10px] font-black tracking-widest">
          <th className="py-3 px-6 text-left rounded-tl-md">Item Description</th>
          <th className="py-3 px-2 text-center">Price</th>
          <th className="py-3 px-2 text-center">Qty</th>
          <th className="py-3 px-2 text-center text-slate-300">VAT/Tax %</th>
          <th className="py-3 px-6 text-right rounded-tr-md">Subtotal</th>
        </tr>
      </thead>
      <tbody className="text-slate-700">
        {invoice.items?.map((item, i) => (
          <tr key={i} className={i % 2 === 1 ? "bg-slate-100/80" : "bg-white"}>
            <td className="py-3 px-6 font-bold">{item.name}</td>
            <td className="py-3 px-2 text-center">{item.price.toLocaleString()}</td>
            <td className="py-3 px-2 text-center">{item.quantity}</td>
            <td className="py-3 px-2 text-center text-[10px] font-medium text-slate-500">
              {item.vat || 0}% / {item.tax || 0}%
            </td>
            <td className="py-3 px-6 text-right font-bold">{calculateLineTotal(item).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <div className="flex justify-between items-start gap-10">
      <div className="w-1/3 space-y-2">
        <div className="flex justify-between bg-slate-200/60 p-2 rounded-sm text-xs font-bold uppercase">
          <span className="text-slate-500">Subtotal</span>
          <span>{totals.subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between bg-slate-200/60 p-2 rounded-sm text-xs font-bold uppercase">
          <span className="text-slate-500">VAT Total</span>
          <span>{totals.vatTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between bg-slate-200/60 p-2 rounded-sm text-xs font-bold uppercase">
          <span className="text-slate-500">Other Tax</span>
          <span>{totals.taxTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between bg-[#1a3a5a] text-white p-2 rounded-sm text-xs font-black uppercase italic">
          <span>Grand Total</span>
          <span>{totals.grandTotal.toLocaleString()}</span>
        </div>
      </div>

      <div className="w-2/3">
        <h4 className="text-sm font-black uppercase text-[#1a3a5a] mb-2 border-b border-[#1a3a5a] inline-block">Terms & Condition</h4>
        <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
          Payment must be completed by the due date to avoid late fees. Please include the invoice number when processing the transfer. All services rendered are subject to standard taxation as per government regulations.
        </p>
      </div>
    </div>

    <div className="mt-16 text-center border-t border-slate-100 pt-8">
       <p className="text-sm font-black text-[#1a3a5a] italic">
         Thank you for your business! We appreciate your trust.
       </p>
    </div>
  </div>
);

export const ClassicTemplate = ({ invoice, totals }) => (
  <div className="max-w-4xl mx-auto bg-white min-h-264 p-10 font-sans text-slate-800 print:min-h-0 print:h-auto">
    <div className="bg-[#2d7a43] text-white p-8 rounded-t-sm flex justify-between items-center mb-6">
      <div className="flex items-center gap-4">
        {invoice.logo ? (
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30 overflow-hidden">
             <img src={invoice.logo} alt="logo" className="object-cover w-full h-full" crossOrigin="anonymous" />
          </div>
        ) : (
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30 font-bold">LOGO</div>
        )}
      </div>
      <div className="text-right">
        <h1 className="text-4xl font-bold tracking-tight uppercase">Invoice</h1>
        <p className="text-xl opacity-90 font-medium">#{invoice.invoiceNumber}</p>
      </div>
    </div>

    <div className="flex justify-end mb-8 text-xs font-bold uppercase tracking-wider text-slate-600">
      <div className="text-right">
        <p>Date: <span className="text-slate-900 ml-2">{new Date(invoice.createdAt).toLocaleDateString()}</span></p>
        <p className="mt-1">Payment Terms: <span className="text-slate-900 ml-2 italic">Due on Receipt</span></p>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-12 mb-10 pb-8 border-b border-slate-100">
      <div>
        <h3 className="text-[11px] font-black uppercase text-[#2d7a43] mb-3 tracking-widest">Company Name</h3>
        <p className="text-sm font-bold text-slate-900 uppercase">{invoice.businessName}</p>
        <p className="text-xs text-slate-500 leading-relaxed mt-1">{invoice.businessAddress}</p>
        <p className="text-xs text-slate-500">{invoice.businessEmail}</p>
      </div>
      <div>
        <h3 className="text-[11px] font-black uppercase text-[#2d7a43] mb-3 tracking-widest">Bill To</h3>
        <p className="text-sm font-bold text-slate-900 uppercase">{invoice.customerName}</p>
        <p className="text-xs text-slate-500 leading-relaxed mt-1">{invoice.customerAddress}</p>
        <p className="text-xs text-slate-500">{invoice.customerEmail}</p>
        {invoice.customerPan && <p className="text-xs font-bold text-slate-700 mt-2">PAN: {invoice.customerPan}</p>}
      </div>
    </div>

    <table className="w-full text-sm mb-8 border-collapse">
      <thead>
        <tr className="bg-[#2d7a43] text-white">
          <th className="px-4 py-3 text-left font-bold uppercase text-[10px] tracking-wider rounded-l-sm">Description</th>
          <th className="px-4 py-3 text-center font-bold uppercase text-[10px] tracking-wider w-20">Qty</th>
          <th className="px-4 py-3 text-center font-bold uppercase text-[10px] tracking-wider w-32">Unit Price</th>
          <th className="px-4 py-3 text-right font-bold uppercase text-[10px] tracking-wider w-32 rounded-r-sm">Total</th>
        </tr>
      </thead>
      <tbody>
        {invoice.items?.map((item, i) => (
          <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-emerald-50/30"}>
            <td className="px-4 py-4 border-b border-slate-100 font-medium text-slate-800">{item.name}</td>
            <td className="px-4 py-4 border-b border-slate-100 text-center font-medium">{item.quantity}</td>
            <td className="px-4 py-4 border-b border-slate-100 text-center text-slate-600">Rs. {item.price.toLocaleString()}</td>
            <td className="px-4 py-4 border-b border-slate-100 text-right font-bold text-slate-900">
              Rs. {calculateLineTotal(item).toLocaleString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    <div className="flex justify-between">
      <div className="w-1/2">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Remarks / Instructions</p>
        <p className="text-xs text-slate-500 italic leading-relaxed">
          Please make all checks payable to {invoice.businessName}.<br />
          Thank you for your business!
        </p>
      </div>
      
      <div className="w-1/3">
        <div className="space-y-2 border-t-2 border-slate-900 pt-4">
          <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
            <span>Subtotal</span>
            <span className="text-slate-900 font-black">Rs. {totals.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
            <span>VAT Total</span>
            <span className="text-slate-900 font-black">Rs. {totals.vatTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
            <span>Other Tax</span>
            <span className="text-slate-900 font-black">Rs. {totals.taxTotal.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between items-center bg-[#2d7a43] text-white p-3 mt-4 rounded-sm shadow-md">
            <span className="text-[10px] font-black uppercase tracking-tighter">Balance Due</span>
            <span className="text-xl font-black italic">Rs. {totals.balanceDue.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-20 flex justify-center">
      <div className="text-center w-48 border-t border-slate-300 pt-2">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Client Signature X</p>
      </div>
    </div>
  </div>
);