import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, History } from 'lucide-react';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="absolute bottom-0 w-full h-[100px] bg-white rounded-t-[40px] shadow-[0px_-8px_32px_0px_rgba(35,44,81,0.08)] flex justify-around items-center px-6 pb-4 pt-2">
      
      {/* Dashboard */}
      <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-center gap-1 w-20 relative">
        {path === '/dashboard' && (
          <div className="absolute top-[-10px] w-20 h-12 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-full -z-10" />
        )}
        <LayoutDashboard size={24} className={path === '/dashboard' ? 'text-white' : 'text-slate-400'} />
        <span className={`text-[10px] font-medium ${path === '/dashboard' ? 'text-white' : 'text-slate-400'}`}>Dashboard</span>
      </button>

      {/* Lapor (Center) */}
      <button onClick={() => navigate('/lapor')} className="flex flex-col items-center justify-center gap-1 w-20 relative">
        {path === '/lapor' && (
          <div className="absolute top-[-10px] w-20 h-12 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-full -z-10" />
        )}
        <PlusCircle size={24} className={path === '/lapor' ? 'text-white' : 'text-slate-400'} />
        <span className={`text-[10px] font-medium ${path === '/lapor' ? 'text-white' : 'text-slate-400'}`}>Lapor</span>
      </button>

      {/* Riwayat */}
      <button onClick={() => navigate('/riwayat')} className="flex flex-col items-center justify-center gap-1 w-20 relative">
        {path === '/riwayat' && (
          <div className="absolute top-[-10px] w-20 h-12 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-full -z-10" />
        )}
        <History size={24} className={path === '/riwayat' ? 'text-white' : 'text-slate-400'} />
        <span className={`text-[10px] font-medium ${path === '/riwayat' ? 'text-white' : 'text-slate-400'}`}>Riwayat</span>
      </button>
      
    </div>
  );
};

export default BottomNav;
