
import React, { useState, useEffect, useMemo } from 'react';
import { UserData, DeployedSite } from '../types';

interface Props {
  data: UserData;
  onAddNew: () => void;
  onDeleteSite: (id: string) => void;
}

const StepDashboard: React.FC<Props> = ({ data, onAddNew, onDeleteSite }) => {
  const [selectedSite, setSelectedSite] = useState<DeployedSite | null>(data.sites[0] || null);
  const [showInvoice, setShowInvoice] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'renew'>('overview');
  const [timeLeft, setTimeLeft] = useState({ y: 0, m: 0, d: 0, s: 0 });

  // Intelligent dynamic graph data
  const siteGraphData = useMemo(() => {
    if (!selectedSite) return [];
    
    const today = new Date().toLocaleDateString();
    const isNewDeployment = selectedSite.registrationDate === today;
    const isAbidasFood = selectedSite.domain.toLowerCase() === 'abidasfoodgallary';

    // Use site ID as a seed for consistent "randomness" for other sites
    const seed = selectedSite.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    return Array.from({ length: 24 }, (_, i) => {
      if (isAbidasFood) {
        // High, professional peaks for Abida's Food Gallery
        return Math.floor(((Math.sin(seed + i * 0.5) + 1) / 2) * 40 + 55); 
      } else if (isNewDeployment) {
        // Almost zero traffic for brand new sites
        return Math.floor(Math.random() * 5) + 2; 
      } else {
        // Unique patterns for other existing sites
        const h = ((Math.sin(seed + i) + 1) / 2) * 50 + 15;
        return Math.floor(h);
      }
    });
  }, [selectedSite]);

  useEffect(() => {
    if (!selectedSite) return;
    const expiry = new Date(selectedSite.expiryDate).getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = expiry - now;
      if (diff <= 0) {
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        y: Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25)),
        m: Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44)),
        d: Math.floor((diff % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24)),
        s: Math.floor((diff % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [selectedSite]);

  if (!selectedSite) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="text-7xl mb-6">🏜️</div>
        <h2 className="text-2xl font-black text-slate-800">Your cloud inventory is empty.</h2>
        <button onClick={onAddNew} className="mt-8 px-10 py-4 bg-blue-600 text-white font-black rounded-2xl uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-500/20">
          Deploy First Node
        </button>
      </div>
    );
  }

  const isAbidas = selectedSite.domain.toLowerCase() === 'abidasfoodgallary';
  const today = new Date().toLocaleDateString();
  const isNew = selectedSite.registrationDate === today;

  return (
    <div className="grid xl:grid-cols-4 gap-10 animate-fade-in">
      {/* Sidebar - Site Inventory */}
      <div className="xl:col-span-1 space-y-4">
        <div className="flex justify-between items-center px-4 mb-4">
           <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Nodes ({data.sites.length})</h3>
           <button onClick={onAddNew} className="text-blue-600 text-xl font-bold hover:scale-110 transition">+</button>
        </div>
        <div className="space-y-3 overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
          {data.sites.map(site => (
            <div 
              key={site.id} 
              onClick={() => { setSelectedSite(site); setActiveTab('overview'); }}
              className={`p-5 rounded-[2rem] border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedSite.id === site.id ? 'border-blue-600 bg-blue-50/30 shadow-lg' : 'border-slate-50 hover:border-slate-100'}`}
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm bg-white p-1 flex-shrink-0 border border-slate-100">
                 <img src={site.logoUrl || `https://ui-avatars.com/api/?name=${site.domain}&background=0D8ABC&color=fff`} className="w-full h-full object-contain" alt="Logo" />
              </div>
              <div className="overflow-hidden">
                 <p className="font-black text-slate-800 text-xs tracking-tight truncate">{site.domain}.rf.gd</p>
                 <p className="text-[8px] font-bold text-slate-400 uppercase truncate">{site.planLabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Console */}
      <div className="xl:col-span-3 space-y-8">
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
           <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-6">
                 <div className="w-20 h-20 bg-white p-2 rounded-2xl shadow-xl overflow-hidden flex-shrink-0 border-4 border-white/10">
                    <img src={selectedSite.logoUrl || `https://ui-avatars.com/api/?name=${selectedSite.domain}&background=0D8ABC&color=fff`} className="w-full h-full object-contain" alt="Logo" />
                 </div>
                 <div>
                    <h2 className="text-3xl font-black tracking-tighter">{selectedSite.domain}.rf.gd</h2>
                    <div className="flex items-center gap-3 mt-1">
                       <span className="bg-green-500/20 text-green-400 px-3 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest border border-green-500/20 flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div> Cluster Online
                       </span>
                       <p className="text-slate-500 text-[8px] font-black uppercase tracking-widest">ID: {selectedSite.id}</p>
                    </div>
                 </div>
              </div>
              <div className="flex gap-3">
                 <button onClick={() => setActiveTab('overview')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}>Resource Manage</button>
                 <button onClick={() => setActiveTab('renew')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'renew' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}>License Status</button>
              </div>
           </div>
           <div className="absolute top-0 right-0 w-[20rem] h-[20rem] bg-blue-600/10 rounded-full blur-[80px] -mr-20 -mt-20"></div>
        </div>

        {activeTab === 'overview' ? (
          <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
             <div className="md:col-span-2 bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl space-y-6">
                <div className="flex justify-between items-center">
                   <div>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Node Traffic (24h)</h4>
                      {isAbidas && <p className="text-[9px] font-bold text-green-600 mt-1 uppercase tracking-widest">🔥 High Demand detected</p>}
                      {isNew && <p className="text-[9px] font-bold text-amber-500 mt-1 uppercase tracking-widest">⏳ Waiting for initial traffic</p>}
                   </div>
                   <span className="text-[9px] font-bold text-blue-600">Peak Load: {Math.max(...siteGraphData)}%</span>
                </div>
                
                {/* Visual Graph with dynamic colors */}
                <div className="h-40 flex items-end gap-1.5 px-2">
                   {siteGraphData.map((h, i) => (
                      <div 
                        key={i} 
                        className={`flex-1 rounded-t-lg transition-all duration-1000 ease-out ${isAbidas ? 'bg-gradient-to-t from-blue-600 to-indigo-400' : isNew ? 'bg-slate-200' : 'bg-gradient-to-t from-slate-400 to-slate-300'}`} 
                        style={{ height: `${h}%` }}
                      ></div>
                   ))}
                </div>

                <div className="pt-6 grid grid-cols-2 gap-4">
                   <a href={`http://${selectedSite.domain}.rf.gd`} target="_blank" className="py-4 bg-slate-900 text-white text-center rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg active:scale-95">Visit Live Site</a>
                   <button onClick={() => setShowInvoice(true)} className="py-4 border-2 border-slate-100 text-slate-900 text-center rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95">View Official Invoice</button>
                </div>
             </div>

             <div className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl space-y-8">
                <div>
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">Cluster Utilization</p>
                   <div className="space-y-6">
                      {[
                        { l: "CPU Allocation", v: isAbidas ? "42.5%" : isNew ? "0.2%" : "4.1%", c: "bg-emerald-500", w: isAbidas ? "45%" : isNew ? "5%" : "12%" }, 
                        { l: "DDR4 Memory", v: isAbidas ? "2.4GB" : isNew ? "120MB" : "480MB", c: "bg-blue-600", w: isAbidas ? "60%" : isNew ? "10%" : "22%" }, 
                        { l: "NVMe Storage", v: "Optimal", c: "bg-indigo-500", w: "5%" }
                      ].map((stat, i) => (
                        <div key={i}>
                           <div className="flex justify-between text-[10px] font-bold mb-2 uppercase"><span>{stat.l}</span><span className="text-slate-400">{stat.v}</span></div>
                           <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden"><div className={`h-full ${stat.c} transition-all duration-1000`} style={{ width: stat.w }}></div></div>
                        </div>
                      ))}
                   </div>
                </div>
                <button onClick={() => onDeleteSite(selectedSite.id)} className="w-full py-3 text-[9px] font-black text-red-500 bg-red-50 rounded-xl uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all active:scale-95">Delete Infrastructure Node</button>
             </div>
          </div>
        ) : (
          <div className="bg-indigo-50 border border-indigo-100 p-10 rounded-[3rem] shadow-xl flex flex-col md:flex-row items-center justify-between gap-10 animate-fade-in relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2 italic">Active Cycle Settlement</h3>
                <p className="text-slate-500 text-sm font-medium mb-8">Node <span className="text-indigo-600 font-black">{selectedSite.domain}.rf.gd</span> settled for ৳{selectedSite.price} ({selectedSite.planDuration} Years).</p>
                <div className="flex gap-10">
                   <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Registered</p><p className="font-black text-slate-900">{selectedSite.registrationDate}</p></div>
                   <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Cycle Completion</p><p className="font-black text-indigo-600">{selectedSite.expiryDate}</p></div>
                </div>
             </div>
             <div className="text-right relative z-10 bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white/80">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">Contract Expiry Countdown</p>
                <div className="flex justify-end gap-6">
                   {[{ v: timeLeft.y, l: "Years" }, { v: timeLeft.m, l: "Months" }, { v: timeLeft.d, l: "Days" }, { v: timeLeft.s, l: "Secs" }].map((t, i) => (
                     <div key={i} className="flex flex-col items-center">
                        <span className="text-4xl font-black text-slate-900 leading-none">{t.v}</span>
                        <span className="text-[8px] font-black text-indigo-500 uppercase tracking-widest mt-1">{t.l}</span>
                     </div>
                   ))}
                </div>
             </div>
             <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-indigo-600/5 rounded-full blur-[100px] -mr-40 -mt-40"></div>
          </div>
        )}
      </div>

      {/* DYNAMIC SMART INVOICE MODAL */}
      {showInvoice && (
        <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-2xl z-[100] flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden animate-fade-in relative border border-slate-200">
            <div className="p-12 relative">
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none -rotate-45"><span className="text-[12rem] font-black">PAID</span></div>
               <div className="flex justify-between items-start mb-10 border-b-2 border-slate-100 pb-10 relative z-10">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-xl">CN</div>
                     <div><h4 className="text-lg font-black text-slate-900 uppercase italic leading-none">CloudNode</h4><p className="text-blue-600 text-[8px] font-black uppercase tracking-[0.3em] mt-2">Managed Infrastructure</p></div>
                  </div>
                  <div className="text-right"><h1 className="text-xl font-black text-slate-900 uppercase leading-none">Official Receipt</h1><p className="text-[8px] font-black text-slate-400 mt-2 uppercase tracking-widest">Ref: #CN-{selectedSite.id}</p></div>
               </div>
               <div className="grid grid-cols-2 gap-10 mb-10 relative z-10 text-[11px]">
                  <div>
                     <p className="text-slate-400 font-black uppercase tracking-widest mb-3">Billing Target:</p>
                     <h5 className="text-lg font-black text-slate-900 uppercase">{data.email?.split('@')[0]}</h5>
                     <p className="text-slate-500 font-bold mt-1 leading-relaxed">{data.address || 'Enterprise Cluster Address'}</p>
                     <div className="mt-4 bg-blue-50 px-3 py-1.5 rounded-lg inline-block">
                        <p className="text-blue-600 font-black text-[9px] uppercase">{selectedSite.domain}.rf.gd</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-slate-400 font-black uppercase tracking-widest mb-3">Transaction Data:</p>
                     <p className="text-slate-500 font-bold mb-1">Payment Method: <span className="text-slate-900">bKash Merchant</span></p>
                     <p className="text-slate-500 font-bold mb-1">Sender Mobile: <span className="text-slate-900">{selectedSite.paymentNumber}</span></p>
                     <p className="text-slate-500 font-bold mb-1">Auth Code: <span className="text-blue-600 font-black italic">{selectedSite.transactionId}</span></p>
                     <p className="text-slate-500 font-bold">Processed: <span className="text-slate-900">{selectedSite.registrationDate}</span></p>
                  </div>
               </div>
               <div className="mb-12 relative z-10 rounded-[2rem] border-2 border-slate-100 overflow-hidden shadow-sm">
                  <table className="w-full text-left">
                     <thead className="bg-slate-900 text-white text-[9px] font-black uppercase tracking-[0.3em]"><tr className="px-4 py-2"><th className="px-6 py-4">Cloud Component</th><th className="px-6 py-4 text-right">Settlement</th></tr></thead>
                     <tbody className="text-[11px]">
                        <tr className="border-b border-slate-50"><td className="px-6 py-8"><p className="font-black text-slate-900 uppercase tracking-tight text-base">{selectedSite.planLabel}</p><p className="text-slate-400 text-[9px] font-bold mt-1 uppercase tracking-widest">Premium NVMe Cluster • Enterprise Scale • {selectedSite.planDuration} Year Cycle</p></td><td className="px-6 py-8 text-right font-black text-slate-900 text-lg italic">৳{selectedSite.price}.00</td></tr>
                        <tr className="bg-blue-600 text-white"><td className="px-6 py-6 text-right font-black uppercase text-[10px] tracking-widest">Total Paid Portfolio Balance</td><td className="px-6 py-6 text-right font-black text-2xl italic tracking-tighter">৳{selectedSite.price}.00</td></tr>
                     </tbody>
                  </table>
               </div>
               <div className="flex justify-between items-center relative z-10 pt-4">
                  <div className="w-24 h-24 border-4 border-blue-600/20 rounded-full flex items-center justify-center -rotate-12 opacity-80 pointer-events-none bg-blue-50/20 shadow-inner"><p className="text-[7px] font-black text-blue-600 uppercase text-center leading-tight">OFFICIAL<br/>CLOUDNODE<br/>STAMP<br/>VERIFIED 2026</p></div>
                  <div className="text-center w-full max-w-[180px]"><div className="pb-3 border-b-2 border-slate-900 relative"><p className="font-serif text-3xl text-slate-900 -rotate-3 italic font-black">Cloudnode</p><span className="absolute bottom-[-16px] right-0 text-[7px] font-mono font-bold text-slate-300">SYSTEM-AUTH-2026</span></div><p className="text-[9px] font-black text-slate-900 uppercase tracking-[0.6em] mt-4 opacity-40">Cluster Controller</p></div>
               </div>
            </div>
            <div className="bg-slate-900 p-8 flex flex-col sm:flex-row justify-center gap-6 z-20">
               <button onClick={() => setShowInvoice(false)} className="px-12 py-5 bg-blue-600 text-white text-[12px] font-black rounded-full uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center justify-center gap-4 active:scale-95 shadow-2xl shadow-blue-500/30">Close Terminal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StepDashboard;
