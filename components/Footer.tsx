
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 text-center text-slate-400 text-sm">
      <p>&copy; {new Date().getFullYear()} CloudNode Infotech. All rights reserved.</p>
      <div className="flex justify-center gap-6 mt-4">
        <a href="#" className="hover:text-slate-600 transition">Privacy Policy</a>
        <a href="#" className="hover:text-slate-600 transition">Terms of Service</a>
      </div>
    </footer>
  );
};

export default Footer;
