
import React, { useState } from 'react';
import { NavTab, UserData } from '../types';

interface Props {
  tab: NavTab;
  isLoggedIn: boolean;
  userData: UserData;
  onManageDomain?: (domain: string) => void;
  onStartRegistration?: () => void;
}

const TabContent: React.FC<Props> = ({ tab, isLoggedIn, userData, onManageDomain, onStartRegistration }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  // --- HOSTING TAB ---
  if (tab === NavTab.HOSTING) {
    return (
      <div className="animate-fade-in space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
          <div className="max-w-3xl">
            <span className="inline-block px-5 py-2 bg-blue-600/10 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-5 border border-blue-500/20">
              Litespeed Enterprise Powered
            </span>
            <h2 className="text-6xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8">
              High-Velocity <br/><span className="text-blue-600 italic">Managed Hosting</span>
            </h2>
            <p className="text-slate-500 text-xl font-medium leading-relaxed">
              Experience zero-latency deployment on our redundant NVMe architecture. Optimized for high-traffic applications.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-slate-50">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Disk I/O Speed</p>
                <p className="text-2xl font-black text-slate-900 italic">3.2 GB/s</p>
             </div>
             <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-slate-50">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Time to First Byte</p>
                <p className="text-2xl font-black text-blue-600 italic">0.02ms</p>
             </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {[
            { 
              title: "NVMe Performance", 
              desc: "Pure Samsung NVMe SSD storage for 20x faster page loads.",
              icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
              color: "blue"
            },
            { 
              title: "Cyber Security Shield", 
              desc: "Advanced DDoS protection and daily malware scrubbing included.",
              icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
              color: "emerald"
            },
            { 
              title: "24/7 Node Watch", 
              desc: "Proactive server monitoring with automatic cluster failover.",
              icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>,
              color: "indigo"
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-10 rounded-[3rem] shadow-xl hover:-translate-y-2 transition-all duration-500 group">
               <div className={`w-16 h-16 bg-${item.color}-50 text-${item.color}-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  {item.icon}
               </div>
               <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{item.title}</h3>
               <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white flex flex-col md:flex-row items-center gap-10 shadow-2xl">
           <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-black tracking-tight">Need a custom environment?</h3>
              <p className="text-slate-400 font-medium text-lg">Our architects can design a cluster specifically for your enterprise needs.</p>
              <button className="px-10 py-5 bg-blue-600 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20">Talk to a Cloud Architect</button>
           </div>
           <div className="w-full md:w-1/3 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-md">
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Global Cluster Stat</span>
                 <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></div>
              </div>
              <div className="space-y-4">
                 {[
                   { l: "Apache HTTPD", v: "Running", s: "text-green-400" },
                   { l: "MySQL Master", v: "Online", s: "text-green-400" },
                   { l: "Redis Cache", v: "Synched", s: "text-blue-400" }
                 ].map((s, i) => (
                   <div key={i} className="flex justify-between text-[11px] font-black uppercase">
                      <span className="text-slate-500">{s.l}</span>
                      <span className={s.s}>{s.v}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    );
  }

  // --- DOMAINS TAB ---
  if (tab === NavTab.DOMAINS) {
    return (
      <div className="animate-fade-in space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-slate-100 pb-12">
           <div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-2 italic">Portfolio <span className="text-blue-600">Inventory</span></h2>
              <p className="text-slate-500 text-lg font-medium">Manage your global digital identities and cloud nodes.</p>
           </div>
           {isLoggedIn && (
             <button onClick={onStartRegistration} className="px-12 py-5 bg-slate-900 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-blue-600 shadow-2xl shadow-slate-900/10 transition-all flex items-center gap-3 active:scale-95">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
                Deploy New Node
             </button>
           )}
        </div>

        {!isLoggedIn ? (
          <div className="text-center py-32 bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-200">
             <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-5xl mx-auto mb-8 shadow-xl">🔐</div>
             <h3 className="text-3xl font-black text-slate-900 tracking-tight">Enterprise Access Required</h3>
             <p className="text-slate-500 mt-3 font-medium text-lg">Please authenticate to access your global node inventory.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {userData.sites.length > 0 ? (
              userData.sites.map((site) => (
                <div key={site.id} className="bg-white border border-slate-100 p-10 rounded-[3.5rem] shadow-xl hover:border-blue-500 hover:shadow-2xl transition-all flex flex-col xl:flex-row justify-between items-center gap-10 group relative overflow-hidden">
                   <div className="flex items-center gap-10 relative z-10">
                      <div className="w-24 h-24 bg-white p-3 rounded-[2rem] shadow-2xl overflow-hidden border-2 border-slate-50 group-hover:scale-110 transition-transform flex-shrink-0">
                        <img src={site.logoUrl || `https://ui-avatars.com/api/?name=${site.domain}&background=0D8ABC&color=fff`} className="w-full h-full object-contain" alt="Logo" />
                      </div>
                      <div className="space-y-3">
                         <h3 className="text-4xl font-black text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">{site.domain}.rf.gd</h3>
                         <div className="flex flex-wrap items-center gap-3">
                            <span className="px-5 py-1.5 bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-emerald-100 flex items-center gap-2">
                               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> Secure Node
                            </span>
                            <span className="px-5 py-1.5 bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-100 italic">
                               Expires: {site.expiryDate}
                            </span>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">ID: {site.id}</p>
                         </div>
                      </div>
                   </div>
                   <div className="flex gap-4 relative z-10 w-full xl:w-auto">
                      <button 
                        onClick={() => onManageDomain?.(site.domain)}
                        className="flex-1 xl:flex-none px-12 py-5 bg-slate-900 text-white text-[11px] font-black rounded-2xl uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl active:scale-95"
                      >
                        Configuration
                      </button>
                      <a href={`http://${site.domain}.rf.gd`} target="_blank" rel="noreferrer" className="flex-1 xl:flex-none px-12 py-5 border-2 border-slate-100 text-slate-600 text-[11px] font-black rounded-2xl uppercase tracking-widest hover:bg-slate-50 transition-all text-center">
                        Launch Live
                      </a>
                   </div>
                   <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-32 -mt-32 opacity-50 group-hover:bg-blue-50 transition-colors"></div>
                </div>
              ))
            ) : (
              <div className="text-center py-32 bg-slate-50 rounded-[4rem] border border-slate-100">
                 <div className="text-6xl mb-8 grayscale opacity-20">📂</div>
                 <p className="text-slate-400 text-xl font-black italic uppercase tracking-widest">Global Asset Inventory is Empty</p>
                 <button onClick={onStartRegistration} className="mt-8 text-blue-600 font-black text-[11px] uppercase tracking-widest hover:underline">Register your first subdomain node now</button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // --- CLOUD TAB ---
  if (tab === NavTab.CLOUD) {
    return (
      <div className="animate-fade-in space-y-16">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-10">
          <div className="max-w-3xl">
            <span className="inline-block px-5 py-2 bg-indigo-600/10 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-5 border border-indigo-500/20">
              Distributed Global Clusters
            </span>
            <h2 className="text-6xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8">
              Autoscale <br/><span className="text-indigo-600 italic">Cloud Engine</span>
            </h2>
            <p className="text-slate-500 text-xl font-medium leading-relaxed">
              Industrial grade infrastructure designed for high-availability workloads. Deploy VM clusters in seconds.
            </p>
          </div>
          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl text-white flex gap-10 border border-white/5">
             <div>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Global Load</p>
                <p className="text-3xl font-black text-emerald-400 italic">14.2%</p>
             </div>
             <div className="w-px h-12 bg-white/10"></div>
             <div>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Active Clusters</p>
                <p className="text-3xl font-black text-white italic">4,192</p>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {[
             { title: "Compute Engine", price: "৳1,200", icon: "⚡", features: ["Dedicated CPU cores", "Live Migration", "Custom ISO Support"] },
             { title: "Object Storage", price: "৳650", icon: "🗄️", features: ["S3 Compatible API", "Triple Replication", "Global CDN Push"] },
             { title: "Cluster VPN", price: "৳1,800", icon: "🛡️", features: ["Private VLANs", "WireGuard Native", "Static IP Aliasing"] }
           ].map((item, idx) => (
             <div key={idx} className="bg-white border border-slate-100 p-10 rounded-[3.5rem] shadow-xl hover:border-indigo-500 transition-all duration-500 group flex flex-col">
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-5xl mb-8 group-hover:bg-indigo-600 group-hover:rotate-6 transition-all duration-500">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{item.title}</h3>
                <div className="space-y-4 mb-12 flex-grow">
                   {item.features.map((f, i) => (
                     <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">{f}</span>
                     </div>
                   ))}
                </div>
                <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                   <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Starting at</span>
                      <p className="text-2xl font-black text-slate-900">{item.price}<span className="text-sm text-slate-400 font-bold">/mo</span></p>
                   </div>
                   <button className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl shadow-indigo-600/20 active:scale-95">Configure</button>
                </div>
             </div>
           ))}
        </div>

        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
           <div className="relative z-10 flex flex-col lg:flex-row items-center gap-20">
              <div className="lg:w-1/2 space-y-8">
                 <h3 className="text-4xl font-black leading-tight tracking-tight">Enterprise Infrastructure <br/><span className="text-indigo-400 italic">Sovereignty</span></h3>
                 <p className="text-slate-400 text-xl font-medium leading-relaxed">Our Tier-4 data centers are geographically isolated to ensure 100% data durability and regulatory compliance.</p>
                 <div className="flex flex-wrap gap-10">
                    <div><p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2">Backbone</p><p className="text-2xl font-black italic">400 Gbps</p></div>
                    <div><p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2">Data Replication</p><p className="text-2xl font-black italic text-indigo-400">Sync x3</p></div>
                 </div>
              </div>
              <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                 {[
                   { l: "Dhaka Cluster", v: "4ms", s: "Online" },
                   { l: "Singapore Edge", v: "22ms", s: "Online" },
                   { l: "NY Data Hub", v: "140ms", s: "Online" },
                   { l: "London Bridge", v: "Synching", s: "Maintenance" }
                 ].map((h, i) => (
                   <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-[2rem] backdrop-blur-xl">
                      <div className="flex items-center justify-between mb-2">
                         <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{h.l}</span>
                         <div className={`w-2 h-2 rounded-full ${h.s === 'Online' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500'}`}></div>
                      </div>
                      <p className="text-2xl font-black tracking-tighter">{h.v}</p>
                   </div>
                 ))}
              </div>
           </div>
           <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-600/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
        </div>
      </div>
    );
  }

  // --- CONTACT TAB ---
  if (tab === NavTab.CONTACT) {
    return (
      <div className="animate-fade-in space-y-16">
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-6">
          <span className="inline-block px-5 py-2 bg-blue-600/10 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em] border border-blue-500/20">
            Priority Enterprise Support
          </span>
          <h2 className="text-7xl font-black text-slate-900 tracking-tighter italic">Connect with <br/><span className="text-blue-600">The Console</span></h2>
          <p className="text-slate-500 text-xl font-medium leading-relaxed px-10">Our elite engineers are available across all timezones to assist with high-stakes deployment challenges.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl h-full flex flex-col justify-between">
              <div className="relative z-10">
                <h3 className="text-3xl font-black mb-12 tracking-tight">Direct Channels</h3>
                <div className="space-y-12">
                  <div className="flex items-start gap-8 group">
                    <div className="w-16 h-16 bg-blue-600/20 rounded-3xl flex items-center justify-center text-blue-400 flex-shrink-0 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Priority Voice Line</p>
                      <p className="text-2xl font-black italic">+880 1840-202229</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-8 group">
                    <div className="w-16 h-16 bg-indigo-600/20 rounded-3xl flex items-center justify-center text-indigo-400 flex-shrink-0 border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Technical Registry</p>
                      <p className="text-2xl font-black italic">support@cloudnode.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-8 group">
                    <div className="w-16 h-16 bg-emerald-600/20 rounded-3xl flex items-center justify-center text-emerald-400 flex-shrink-0 border border-emerald-500/20 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Corporate Headquarters</p>
                      <p className="text-xl font-black leading-relaxed italic">Cluster Hub 4, Tech District<br />Dhaka, Bangladesh</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 bg-white/5 border border-white/10 p-8 rounded-[2.5rem] mt-12">
                 <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-xl">⚡</div>
                    <div><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">SLA Agreement</p><p className="text-sm font-black uppercase tracking-widest">2-Hour Response Guarantee</p></div>
                 </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-slate-100 p-12 rounded-[3.5rem] shadow-2xl flex flex-col justify-between">
            {formSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-fade-in space-y-8">
                <div className="w-32 h-32 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-[0_20px_60px_rgba(16,185,129,0.2)]">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                   <h3 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Transmission Successful</h3>
                   <p className="text-slate-500 text-xl font-medium leading-relaxed">Our infrastructure engineers have received your request. <br/>Check your registered email for Ticket ID.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Executive Name</label>
                    <input type="text" required placeholder="Full Name" className="w-full px-8 py-5 rounded-[2rem] border-2 border-slate-50 focus:border-blue-600 focus:bg-white outline-none transition-all font-black text-slate-700 bg-slate-50/50 shadow-sm" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Work Email</label>
                    <input type="email" required placeholder="name@company.com" className="w-full px-8 py-5 rounded-[2rem] border-2 border-slate-50 focus:border-blue-600 focus:bg-white outline-none transition-all font-black text-slate-700 bg-slate-50/50 shadow-sm" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Thikana (Address)</label>
                  <input type="text" required placeholder="Building, City, Country" className="w-full px-8 py-5 rounded-[2rem] border-2 border-slate-50 focus:border-blue-600 focus:bg-white outline-none transition-all font-black text-slate-700 bg-slate-50/50 shadow-sm" />
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Inquiry / Project Details</label>
                  <textarea rows={6} required placeholder="Briefly describe your requirements..." className="w-full px-8 py-6 rounded-[2.5rem] border-2 border-slate-50 focus:border-blue-600 focus:bg-white outline-none transition-all font-black text-slate-700 bg-slate-50/50 resize-none shadow-sm"></textarea>
                </div>

                <button type="submit" className="w-full py-6 bg-slate-900 text-white text-[12px] font-black rounded-[2rem] uppercase tracking-[0.4em] hover:bg-blue-600 transition-all shadow-2xl shadow-slate-900/10 active:scale-95 flex items-center justify-center gap-4">
                  Deploy Ticket to Queue
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-32 text-center animate-fade-in bg-slate-50 rounded-[5rem] border border-slate-100">
       <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center text-5xl mx-auto mb-10 shadow-2xl">⏳</div>
       <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4 italic">{tab.toUpperCase()} Module Synchronizing</h2>
       <p className="text-slate-400 text-lg font-bold uppercase tracking-widest opacity-60">Initializing Cluster Resources...</p>
    </div>
  );
};

export default TabContent;
