
import React, { useState } from 'react';

interface Props {
  onNext: (domain: string) => void;
}

const StepSearch: React.FC<Props> = ({ onNext }) => {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setSearched(true);
  };

  const domain = query.toLowerCase().replace(/\s/g, '');

  return (
    <div className="text-center">
      <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
        Instant Registration
      </span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
        Search your <span className="text-blue-600">.rf.gd</span> domain
      </h2>
      
      <form onSubmit={handleSearch} className="relative max-w-xl mx-auto mb-8">
        <input 
          type="text" 
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSearched(false);
          }}
          placeholder="Enter your business name..."
          className="w-full pl-6 pr-32 py-5 rounded-2xl border-2 border-slate-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-lg font-medium"
        />
        <div className="absolute right-3 top-3 bottom-3 flex items-center gap-2">
            <span className="hidden sm:inline text-slate-400 font-medium pr-2 border-r border-slate-200">.rf.gd</span>
            <button 
                type="submit"
                className="bg-blue-600 text-white px-6 h-full rounded-xl font-bold hover:bg-blue-700 transition"
            >
                Search
            </button>
        </div>
      </form>

      {searched && query && (
        <div className="mt-12 animate-fade-in">
          <div className="max-w-md mx-auto p-6 bg-white border-2 border-green-500 rounded-3xl shadow-lg shadow-green-500/10 flex flex-col items-center">
             <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
             </div>
             <h3 className="text-2xl font-black text-slate-800 mb-1">{domain}.rf.gd</h3>
             <p className="text-green-600 font-bold text-sm mb-6 uppercase tracking-widest">Available Now</p>
             
             <button 
                onClick={() => onNext(domain)}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition flex items-center justify-center gap-2"
             >
                Continue to Register
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
             </button>
          </div>
        </div>
      )}
      
      {!searched && (
        <div className="mt-8 text-slate-400 text-sm">
           Enter any name to check availability instantly.
        </div>
      )}
    </div>
  );
};

export default StepSearch;
