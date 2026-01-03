
import React, { useState } from 'react';
import { UserData } from '../types';

interface Props {
  data: UserData;
  onUpdate: (data: Partial<UserData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const StepPayment: React.FC<Props> = ({ data, onUpdate, onNext, onBack }) => {
  const [txId, setTxId] = useState('');
  const [senderNum, setSenderNum] = useState(data.mobile || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Simulate API verification
    setTimeout(() => {
      // Logic for transaction id ending with "ll"
      if (txId.toLowerCase().endsWith('ll')) {
        setError('Transaction Failed! Payment Not Verified. Please check Transaction ID.');
        setLoading(false);
        return;
      }

      onUpdate({ 
        paymentNumber: senderNum,
        transactionId: txId
      });
      setLoading(false);
      setVerified(true);
      setTimeout(onNext, 1200);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tighter italic">Secure Settle Terminal</h2>
        <p className="text-slate-500 font-medium italic text-sm">Settling ৳{data.totalPrice} for {data.domain}.rf.gd Node</p>
      </div>
      
      <div className="bg-[#E2136E] rounded-[2.5rem] overflow-hidden shadow-2xl border border-pink-400">
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <img src="https://i.postimg.cc/wT9c17vy/bikash.jpg" alt="bKash" className="h-10 rounded-xl bg-white p-1" />
          <span className="text-white font-black text-xl tracking-tighter italic">৳{data.totalPrice}.00</span>
        </div>
        
        <div className="bg-white p-8">
          <div className="bg-pink-50 border border-pink-100 p-5 rounded-[2rem] mb-8 flex items-center justify-between">
            <div>
               <p className="text-[9px] font-black text-pink-600 uppercase tracking-[0.2em] mb-1">Merchant Account</p>
               <p className="text-xl font-black text-slate-900">+880 1840-202229</p>
            </div>
            <div className="w-12 h-12 bg-pink-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" /><path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" /></svg>
            </div>
          </div>

          <form onSubmit={handlePayment} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Sender bKash No.</label>
                  <input 
                    type="tel" required
                    value={senderNum}
                    onChange={(e) => setSenderNum(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-slate-50 focus:border-pink-500 outline-none transition-all font-bold text-slate-700 bg-slate-50/50"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Transaction ID</label>
                  <input 
                    type="text" required
                    value={txId}
                    onChange={(e) => setTxId(e.target.value)}
                    placeholder="e.g. TRID1234"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-slate-50 focus:border-pink-500 outline-none transition-all font-mono font-bold text-slate-700 bg-slate-50/50 uppercase"
                  />
               </div>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center animate-fade-in border border-red-100 italic">
                {error}
              </div>
            )}

            {loading ? (
              <button disabled className="w-full py-5 bg-pink-50 text-pink-400 font-black rounded-2xl flex items-center justify-center gap-4 border-2 border-pink-100">
                <div className="w-5 h-5 border-4 border-pink-400 border-t-transparent rounded-full animate-spin"></div>
                VERIFYING SETTLEMENT...
              </button>
            ) : verified ? (
              <div className="w-full py-5 bg-green-500 text-white font-black rounded-2xl text-[11px] uppercase tracking-[0.3em] text-center animate-fade-in shadow-xl shadow-green-500/20">
                ✓ SETTLEMENT CONFIRMED
              </div>
            ) : (
              <button type="submit" className="w-full py-5 bg-[#E2136E] text-white font-black rounded-2xl hover:bg-[#c1105d] transition-all shadow-xl shadow-pink-500/20 text-[11px] uppercase tracking-[0.3em] active:scale-95">
                Execute Deployment
              </button>
            )}
          </form>
        </div>
      </div>
      
      <button onClick={onBack} className="w-full mt-10 text-slate-400 text-[9px] font-black hover:text-slate-900 transition-colors uppercase tracking-[0.3em] italic">
        Return to Infrastructure Config
      </button>
    </div>
  );
};

export default StepPayment;
