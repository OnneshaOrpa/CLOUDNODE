
import React from 'react';
import { UserData } from '../types';

interface Props {
  data: UserData;
  onDashboard: () => void;
}

const StepSuccess: React.FC<Props> = ({ data, onDashboard }) => {
  const finalLink = `http://${data.domain}.rf.gd`;

  return (
    <div className="text-center py-10">
      <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h2 className="text-4xl font-black text-slate-900 mb-2">Website Published!</h2>
      <p className="text-green-600 font-bold uppercase tracking-widest text-xs mb-6">Successfully saved to your Cloud Inventory</p>
      
      <p className="text-slate-500 max-w-lg mx-auto mb-10 text-lg">
        Congratulations! Your high-performance cloud hosting is active and your website is now live globally.
      </p>

      <div className="max-w-md mx-auto bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Live URL</p>
        <a 
          href={finalLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-2xl font-bold text-blue-600 hover:underline break-all"
        >
          {data.domain}.rf.gd
        </a>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a 
          href={finalLink}
          target="_blank"
          className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition shadow-xl shadow-blue-500/20"
        >
          Visit Website
        </a>
        <button 
          onClick={onDashboard}
          className="px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition"
        >
          Manage Dashboard
        </button>
      </div>
      
      <p className="mt-12 text-slate-400 text-sm">
        Account Sync: <span className="text-blue-600 font-bold">{data.email || 'Guest Session'}</span>
      </p>
    </div>
  );
};

export default StepSuccess;
