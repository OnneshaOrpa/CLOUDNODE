
import React, { useState } from 'react';

interface Props {
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

const Login: React.FC<Props> = ({ onClose, onLoginSuccess }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [error, setError] = useState('');

  // Password validation criteria
  const validation = {
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    isLong: password.length >= 6
  };

  const isFormValid = email.includes('@') && 
                    Object.values(validation).every(Boolean) &&
                    (!isRegistering || (phone.length >= 10 && birthYear.length === 4));

  const handleAction = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const savedUsers = JSON.parse(localStorage.getItem('cloudnode_v4_users') || '{}');

    if (isRegistering) {
      // Registration Logic
      if (savedUsers[email] || email === 'afif34643@gmail.com') {
        setError('This email is already registered.');
        return;
      }

      const newUser = { email, password, phone, birthYear };
      savedUsers[email] = newUser;
      localStorage.setItem('cloudnode_v4_users', JSON.stringify(savedUsers));
      
      // Auto switch to login with success message
      setIsRegistering(false);
      setError('Registration Successful! Please login now.');
    } else {
      // Login Logic
      const adminEmail = 'afif34643@gmail.com';
      const adminPass = 'Afif123@';

      if (email === adminEmail && password === adminPass) {
        onLoginSuccess(email);
        return;
      }

      const user = savedUsers[email];
      if (user && user.password === password) {
        onLoginSuccess(email);
      } else if (!user && email !== adminEmail) {
        setError('Account not found. Please register first.');
      } else {
        setError('Invalid password. Please try again.');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-fade-in border border-slate-100">
        <div className="p-8 md:p-10">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic">
                {isRegistering ? 'Register Node' : 'Console Login'}
              </h2>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1">
                {isRegistering ? 'Create global infrastructure ID' : 'Access management terminal'}
              </p>
            </div>
            <button onClick={onClose} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <form onSubmit={handleAction} className="space-y-5">
            {error && (
              <div className={`p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center animate-fade-in border ${error.includes('Successful') ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-6 py-4 rounded-2xl border-2 border-slate-50 focus:border-blue-600 focus:bg-white outline-none transition-all font-bold text-slate-700 bg-slate-50/50"
              />
            </div>

            {isRegistering && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Phone</label>
                  <input 
                    type="tel" required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-slate-50 focus:border-blue-600 focus:bg-white outline-none transition-all font-bold text-slate-700 bg-slate-50/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Birth Year</label>
                  <input 
                    type="number" required
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value)}
                    placeholder="YYYY"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-slate-50 focus:border-blue-600 focus:bg-white outline-none transition-all font-bold text-slate-700 bg-slate-50/50"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-6 py-4 rounded-2xl border-2 border-slate-50 focus:border-blue-600 focus:bg-white outline-none transition-all font-bold text-slate-700 bg-slate-50/50"
              />
              
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                {[
                  { label: "A-Z", met: validation.hasUpper },
                  { label: "a-z", met: validation.hasLower },
                  { label: "0-9", met: validation.hasNumber },
                  { label: "Special", met: validation.hasSpecial },
                ].map((req, i) => (
                  <div key={i} className={`flex items-center gap-2 text-[8px] font-black uppercase tracking-wider ${req.met ? 'text-green-500' : 'text-slate-300'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${req.met ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                    {req.label}
                  </div>
                ))}
              </div>
            </div>

            <button 
              disabled={!isFormValid}
              type="submit"
              className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl hover:bg-blue-600 transition-all shadow-xl shadow-slate-900/10 disabled:opacity-30 disabled:grayscale mt-4 uppercase text-[11px] tracking-[0.3em] active:scale-95"
            >
              {isRegistering ? 'Initialize Identity' : 'Secure Access'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">
              {isRegistering ? 'Already have an ID?' : "Don't have an infrastructure ID?"}
              <button 
                onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
                className="ml-2 text-blue-600 font-black hover:underline underline-offset-4"
              >
                {isRegistering ? 'Login Now' : 'Register Identity'}
              </button>
            </p>
          </div>
        </div>
        <div className="bg-slate-50 py-5 text-center border-t border-slate-100">
           <span className="text-[9px] font-black text-slate-400 tracking-[0.4em] uppercase">Secured by CloudNode Auth Terminal v4.0</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
