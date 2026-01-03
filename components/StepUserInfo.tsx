
import React from 'react';
import { UserData, COUNTRIES } from '../types';

interface Props {
  data: UserData;
  onUpdate: (data: Partial<UserData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const StepUserInfo: React.FC<Props> = ({ data, onUpdate, onNext, onBack }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.address && data.mobile) {
      onNext();
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Complete Your Profile</h2>
      <p className="text-slate-500 mb-8">We need a few more details to set up your account for <span className="font-bold text-blue-600">{data.domain}.rf.gd</span></p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Select Country</label>
            <select 
              value={data.country}
              onChange={(e) => onUpdate({ country: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
            >
              {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Mobile Number</label>
            <input 
              type="tel"
              required
              value={data.mobile}
              onChange={(e) => onUpdate({ mobile: e.target.value })}
              placeholder="+880 1XXX XXXXXX"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 ml-1">Full Address</label>
          <textarea 
            required
            rows={3}
            value={data.address}
            onChange={(e) => onUpdate({ address: e.target.value })}
            placeholder="Street, City, Postcode"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all resize-none"
          />
        </div>

        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-center gap-4">
            <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <div>
                <p className="text-blue-900 font-bold text-sm">Domain Confirmed</p>
                <p className="text-blue-700 text-xs">Your chosen subdomain {data.domain}.rf.gd is currently available.</p>
            </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button 
            type="button"
            onClick={onBack}
            className="flex-1 py-4 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition"
          >
            Back
          </button>
          <button 
            type="submit"
            className="flex-[2] py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/20"
          >
            Proceed to Plans
          </button>
        </div>
      </form>
    </div>
  );
};

export default StepUserInfo;
