
import React, { useState, useEffect } from 'react';

interface Props {
  onNext: () => void;
}

const StepDeploy: React.FC<Props> = ({ onNext }) => {
  const [file, setFile] = useState<File | null>(null);
  const [deploying, setDeploying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: any;
    if (deploying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(onNext, 1000);
            return 100;
          }
          return prev + 1;
        });
      }, 600); // ~60 seconds for 100%
    }
    return () => clearInterval(interval);
  }, [deploying, onNext]);

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Deploy Your Website</h2>
      <p className="text-slate-500 mb-8">Upload your website files (HTML, CSS, JS) to publish instantly.</p>

      {!deploying ? (
        <div className="max-w-md mx-auto">
          <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-200 rounded-3xl cursor-pointer hover:bg-slate-50 hover:border-blue-400 transition-all group">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p className="text-sm font-bold text-slate-700 mb-1">{file ? file.name : 'Click to upload files'}</p>
              <p className="text-xs text-slate-400">ZIP, HTML, or Single files supported</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </label>

          <button 
            disabled={!file}
            onClick={() => setDeploying(true)}
            className="w-full mt-6 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition disabled:opacity-50 shadow-xl shadow-blue-500/20"
          >
            Start Deployment
          </button>
        </div>
      ) : (
        <div className="max-w-md mx-auto space-y-8 py-10">
          <div className="relative w-48 h-48 mx-auto">
             <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle className="text-slate-100" strokeWidth="8" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
                <circle 
                  className="text-blue-600 transition-all duration-300 ease-out" 
                  strokeWidth="8" 
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * progress) / 100}
                  strokeLinecap="round" 
                  stroke="currentColor" 
                  fill="transparent" 
                  r="40" 
                  cx="50" 
                  cy="50" 
                />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-slate-900">{progress}%</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Progress</span>
             </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-800">Finalizing Server Setup</h3>
            <p className="text-slate-500 text-sm animate-pulse">Configuring DNS and SSL for your new domain...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StepDeploy;
