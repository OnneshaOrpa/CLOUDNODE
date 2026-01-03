
import React, { useState } from 'react';
import { NavTab, UserData } from '../types';

interface Props {
  isLoggedIn: boolean;
  userData: UserData;
  onLoginClick: () => void;
  onLogout: () => void;
  onTabChange: (tab: NavTab) => void;
  activeTab: NavTab;
}

const Header: React.FC<Props> = ({ isLoggedIn, userData, onLoginClick, onLogout, onTabChange, activeTab }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="py-6 px-10 flex justify-between items-center bg-white border-b border-slate-100 sticky top-0 z-40 backdrop-blur-md bg-white/80">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onTabChange(NavTab.HOME)}>
        <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-2xl group-hover:bg-blue-600 transition-colors duration-500">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <div className="leading-none">
           <span className="text-2xl font-black tracking-tighter text-slate-900 block uppercase">CloudNode</span>
           <span className="text-[8px] font-black text-blue-600 uppercase tracking-[0.4em] ml-0.5">Enterprise Cloud</span>
        </div>
      </div>
      
      <nav className="hidden lg:flex gap-10">
        {[
          { id: NavTab.HOSTING, label: 'Hosting' },
          { id: NavTab.DOMAINS, label: 'Domains' },
          { id: NavTab.CLOUD, label: 'Cloud' },
          { id: NavTab.CONTACT, label: 'Contact' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`transition-all relative text-[11px] font-black uppercase tracking-[0.2em] py-2 ${activeTab === tab.id ? 'text-blue-600' : 'text-slate-400 hover:text-slate-900'}`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-full animate-fade-in"></span>
            )}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-6">
        {isLoggedIn ? (
          <div className="relative">
            <div 
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-4 bg-slate-50 border border-slate-100 px-5 py-2.5 rounded-[1.5rem] cursor-pointer hover:bg-slate-100 transition-all group"
            >
              <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center text-white text-[12px] font-black shadow-lg">
                {userData.email?.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block">
                 <p className="text-[10px] font-black text-slate-900 uppercase tracking-wider leading-none">{userData.email?.split('@')[0]}</p>
                 <div className="flex items-center gap-1.5 mt-1">
                    <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                    <p className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Console Admin</p>
                 </div>
              </div>
              <svg className={`w-4 h-4 text-slate-400 transition-transform ${showDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
            </div>

            {showDropdown && (
              <div className="absolute right-0 mt-4 w-56 bg-white rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] border border-slate-100 overflow-hidden animate-fade-in py-3 z-50">
                <div className="px-6 py-3 border-b border-slate-50 mb-2">
                   <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Global ID</p>
                   <p className="text-[10px] font-bold text-slate-900 truncate">{userData.email}</p>
                </div>
                <button 
                  onClick={() => { setShowDropdown(false); onTabChange(NavTab.DOMAINS); }}
                  className="w-full text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 hover:text-blue-600 flex items-center gap-4 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 10h16M4 14h16" /></svg>
                  My Portfolio
                </button>
                <button 
                  onClick={() => { setShowDropdown(false); onLogout(); }}
                  className="w-full text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 flex items-center gap-4 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7" /></svg>
                  Disconnect
                </button>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={onLoginClick}
            className="bg-slate-900 text-white px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-2xl shadow-slate-900/20 active:scale-95 flex items-center gap-3"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 16l-4-4m0 0l4-4m-4 4h14" /></svg>
            Console Login
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
