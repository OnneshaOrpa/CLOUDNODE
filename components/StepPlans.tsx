
import React, { useState } from 'react';
import { UserData, PLANS, Plan } from '../types';

interface Props {
  data: UserData;
  onUpdate: (data: Partial<UserData>) => void;
  onNext: () => void;
  onBack: () => void;
  isOfferActive: boolean;
}

const StepPlans: React.FC<Props> = ({ data, onUpdate, onNext, onBack, isOfferActive }) => {
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'HASPECIAL') {
      setIsCouponApplied(true);
      setCouponError('');
      // If a plan was already selected, update the price
      const currentPlan = PLANS.find(p => p.years === data.planDuration);
      if (currentPlan) {
        const basePrice = isOfferActive ? currentPlan.price : currentPlan.oldPrice;
        onUpdate({ totalPrice: Math.floor(basePrice * 0.65) });
      }
    } else {
      setCouponError('Invalid coupon code.');
      setIsCouponApplied(false);
    }
  };

  const handlePlanSelect = (plan: Plan) => {
    let basePrice = isOfferActive ? plan.price : plan.oldPrice;
    if (isCouponApplied) {
      basePrice = Math.floor(basePrice * 0.65);
    }
    onUpdate({ 
      planDuration: plan.years, 
      totalPrice: basePrice 
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-block px-4 py-1 bg-blue-600/10 text-blue-600 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-3 border border-blue-500/10">
          {isOfferActive ? 'NEW YEAR 2026 OFFER IS LIVE' : 'STANDARD RATES APPLIED'}
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tighter">
          Choose Your <span className="text-blue-600 italic">Cluster Node</span>
        </h2>
        <p className="text-slate-500 text-sm font-medium max-w-xl mx-auto">
          Secure your infrastructure at limited rates. Price hike (1.5x) at 12:01 AM.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 items-stretch">
        {PLANS.map((plan) => {
          let currentPrice = isOfferActive ? plan.price : plan.oldPrice;
          if (isCouponApplied) {
            currentPrice = Math.floor(currentPrice * 0.65);
          }
          const isSelected = data.planDuration === plan.years;
          
          return (
            <div
              key={plan.years}
              className={`relative flex flex-col bg-white rounded-[2rem] border transition-all duration-300 ${
                plan.recommended ? 'border-blue-600 ring-4 ring-blue-600/5 z-10' : 'border-slate-100'
              } ${isSelected ? 'shadow-2xl border-blue-600 scale-[1.02]' : 'shadow-lg hover:border-slate-300'}`}
            >
              {plan.recommended && (
                <div className="w-full bg-blue-600 text-white text-center py-1.5 rounded-t-[1.9rem] text-[8px] font-black uppercase tracking-[0.2em]">
                  ⭐ RECOMMENDED FOR 2026
                </div>
              )}

              <div className="p-6 flex-grow flex flex-col">
                <div className="mb-6">
                  <span className={`text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${plan.recommended ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                    {plan.badge}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-3 mb-1 tracking-tight">{plan.label}</h3>
                  <p className="text-slate-400 text-[9px] font-bold uppercase tracking-wider">{plan.years} Year License</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-black text-slate-900">৳</span>
                    <span className="text-4xl font-black text-slate-900 tracking-tighter">
                      {Math.floor(currentPrice / (plan.years * 12))}
                    </span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">/mo</span>
                  </div>
                  {(isOfferActive || isCouponApplied) && (
                    <div className="mt-1 flex flex-col gap-1">
                       <span className="text-slate-400 line-through text-[9px] font-bold tracking-tight italic">
                         Standard: ৳{Math.floor(plan.oldPrice / (plan.years * 12))}
                       </span>
                       <span className="text-emerald-600 text-[8px] font-black uppercase tracking-tighter">
                         {isCouponApplied ? 'EXTRA 35% OFF APPLIED' : '35% OFF APPLIED'}
                       </span>
                    </div>
                  )}
                  <div className="mt-3 pt-3 border-t border-slate-50">
                    <p className="text-slate-900 text-[9px] font-black uppercase tracking-widest">Final Settlement: <span className="text-blue-600">৳{currentPrice}</span></p>
                  </div>
                </div>

                <button
                  onClick={() => handlePlanSelect(plan)}
                  className={`w-full py-3.5 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all mb-8 ${
                    isSelected 
                      ? 'bg-slate-900 text-white shadow-lg' 
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
                  }`}
                >
                  {isSelected ? 'SELECTED' : 'CHOOSE PLAN'}
                </button>

                <div className="space-y-3">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">Cluster Specifications</p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <svg className="w-3 h-3 text-emerald-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
                        <span className="text-[10px] font-bold text-slate-600 leading-tight">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-12 flex justify-center">
        {!showCouponInput ? (
          <button 
            onClick={() => setShowCouponInput(true)}
            className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline underline-offset-4 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
            Have a coupon?
          </button>
        ) : (
          <div className="w-full max-w-sm bg-white p-4 rounded-3xl border border-slate-100 shadow-xl animate-fade-in">
             <div className="flex gap-2">
                <input 
                  type="text" 
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter Code"
                  className="flex-grow px-5 py-3 rounded-xl border-2 border-slate-50 focus:border-blue-600 outline-none text-[10px] font-black uppercase tracking-widest bg-slate-50"
                />
                <button 
                  onClick={applyCoupon}
                  className="px-6 py-3 bg-slate-900 text-white text-[9px] font-black rounded-xl uppercase tracking-widest hover:bg-blue-600 transition-all"
                >
                  Apply
                </button>
             </div>
             {couponError && <p className="text-red-500 text-[8px] font-black uppercase tracking-widest mt-2 ml-2">{couponError}</p>}
             {isCouponApplied && <p className="text-emerald-600 text-[8px] font-black uppercase tracking-widest mt-2 ml-2 flex items-center gap-2">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                HASPECIAL Activated!
             </p>}
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50 p-6 rounded-[2rem] border border-slate-100 gap-6">
        <div>
           <p className="text-slate-400 text-[8px] font-black uppercase tracking-[0.3em] mb-1">Configuration Summary</p>
           <p className="text-lg font-black text-slate-900 italic tracking-tight">{data.domain}.rf.gd • ৳{data.totalPrice}</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button 
            onClick={onBack}
            className="flex-1 sm:flex-none px-6 py-3.5 text-slate-500 text-[9px] font-black uppercase tracking-widest hover:text-slate-900 transition border border-slate-200 rounded-xl bg-white"
          >
            Back
          </button>
          <button 
            onClick={onNext}
            className="flex-1 sm:flex-none px-8 py-3.5 bg-slate-900 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-blue-600 transition shadow-xl active:scale-95 flex items-center justify-center gap-3 group"
          >
            Continue Settle
            <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StepPlans;
