import React from 'react';
import { useNavigate } from 'react-router-dom';

const Lapor = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-96 h-[874px] relative bg-violet-50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="w-80 h-[632px] left-[32px] top-[126px] absolute z-10 overflow-y-auto no-scrollbar pb-32 pt-2 flex flex-col gap-6">
          <div className="w-full flex justify-center relative">
            <img className="w-full h-48 rounded-[20px] object-cover" src="https://images.unsplash.com/photo-1628102491629-778571d893a3?auto=format&fit=crop&q=80&w=600" alt="Food Waste" />
            <div className="p-4 absolute -bottom-5 right-4 bg-green-300 rounded-full flex justify-center items-center shadow-lg">
              <svg className="w-6 h-6 text-teal-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1-11v6h2v-6h-2zm0-4v2h2V7h-2z" /></svg>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2 mt-4">
            <div className="text-center text-blue-950 text-xl font-black font-['Inter'] leading-5">Too Wise To Waste</div>
            <div className="text-center text-slate-600 text-sm font-normal font-['Inter'] leading-6">Laporkan sisa makanan Anda hari ini untuk<br/>membantu ekosistem pangan yang lebih<br/>baik.</div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="text-sky-700 text-sm font-bold font-['Inter'] uppercase leading-6 tracking-widest pl-2">Jenis Limbah</div>
            <div className="w-full h-16 bg-white rounded-[32px] shadow-[0px_4px_16px_rgba(35,44,81,0.04)] flex items-center px-6 relative cursor-pointer">
              <div className="text-blue-950/75 text-sm font-semibold font-['Inter']">Pilih kategori makanan</div>
              <svg className="w-5 h-5 absolute right-6 text-blue-950/75" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="text-sky-700 text-sm font-bold font-['Inter'] uppercase leading-6 tracking-widest pl-2">Estimasi Berat (kg)</div>
            <div className="w-full h-16 bg-white rounded-[32px] shadow-[0px_4px_16px_rgba(35,44,81,0.04)] flex items-center px-6 relative">
              <div className="text-gray-500 text-sm font-semibold font-['Inter'] flex-1">0.0</div>
              <div className="text-slate-600 text-sm font-bold font-['Inter']">KG</div>
            </div>
          </div>

          <div className="flex flex-col mt-4">
            <div 
              onClick={() => navigate('/success')}
              className="w-full py-5 bg-gradient-to-r from-sky-700 to-blue-400 rounded-full flex justify-center items-center shadow-lg cursor-pointer transition-transform hover:scale-105 active:scale-95"
            >
              <div className="text-white text-lg font-bold font-['Inter'] leading-7">Submit Laporan</div>
            </div>
          </div>
        </div>
        <div className="w-96 h-32 left-0 top-[-1px] absolute bg-violet-50/80 backdrop-blur-md z-30" />
        <div className="w-80 h-11 left-[26px] top-[62px] absolute z-40">
          <div className="w-10 h-10 left-0 top-[1.50px] absolute bg-blue-400 rounded-full shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline outline-2 outline-offset-[-2px] outline-white inline-flex justify-center items-center overflow-hidden">
            <img className="flex-1 self-stretch relative" src="https://placehold.co/36x36/4facfe/ffffff" alt="Avatar" />
          </div>
          <div className="left-[52px] top-[7px] absolute inline-flex flex-col justify-start items-start w-[200px]">
            <div className="w-full h-7 text-blue-950 text-xl font-bold font-['Inter'] leading-7 whitespace-nowrap overflow-hidden text-ellipsis">Lapor Sisa Makanan</div>
          </div>
        </div>
        <div 
          onClick={() => navigate('/notifications')}
          className="w-10 h-10 left-[332px] top-[65px] absolute bg-white rounded-full shadow-sm z-40 flex items-center justify-center cursor-pointer"
        >
          <svg className="w-5 h-5 text-sky-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </div>
        <div className="w-96 px-6 py-5 left-0 top-0 absolute inline-flex justify-center items-center gap-40 z-40">
          <div className="flex-1 h-5 pt-[1.50px] flex justify-center items-center gap-2.5">
            <div className="text-center justify-start text-black text-base font-['SF_Pro'] leading-5">9:41</div>
          </div>
          <div className="flex-1 h-5 pr-px pt-px flex justify-center items-center gap-1.5">
            <div className="w-5 h-3 bg-black" />
            <div className="w-4 h-3 bg-black" />
            <div className="w-7 h-3 relative">
              <div className="w-6 h-3 left-0 top-0 absolute opacity-30 rounded border border-black" />
              <div className="w-[1.33px] h-1 left-[26px] top-[4.50px] absolute opacity-40 bg-black" />
              <div className="w-5 h-2 left-[2px] top-[2px] absolute bg-black rounded-sm" />
            </div>
          </div>
        </div>
        
        {/* Bottom Nav */}
        <div data-property-1="Variant3" className="w-96 h-28 left-0 top-[768px] absolute bg-white/80 rounded-tl-[40px] rounded-tr-[40px] shadow-[0px_-8px_32px_0px_rgba(35,44,81,0.08)] backdrop-blur-[20px] z-50">
          <div className="w-32 h-16 px-6 py-2 left-[139px] top-[13px] absolute bg-gradient-to-br from-sky-700 to-blue-400 rounded-full inline-flex flex-col justify-center items-center shadow-[0px_4px_6px_-4px_rgba(59,130,246,0.30)] shadow-[0px_10px_15px_-3px_rgba(59,130,246,0.30)]">
          </div>
          <div 
            onClick={() => navigate('/dashboard')}
            className="w-20 px-4 py-2 left-[35px] top-[19px] absolute rounded-full inline-flex flex-col justify-center items-center cursor-pointer"
          >
            <div className="flex flex-col justify-start items-start text-blue-950/40 hover:text-blue-950 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            </div>
            <div className="pt-1 flex flex-col justify-start items-start">
              <div className="justify-center text-blue-950/40 text-xs font-semibold font-['Inter'] leading-4 tracking-tight">Dashboard</div>
            </div>
          </div>
          <div className="px-4 py-2 left-[162px] top-[18px] absolute rounded-full inline-flex flex-col justify-center items-center cursor-pointer">
            <div className="flex flex-col justify-start items-start text-white">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </div>
            <div className="pt-1 flex flex-col justify-start items-start">
              <div className="justify-center text-white text-xs font-semibold font-['Inter'] leading-4 tracking-tight">Lapor</div>
            </div>
          </div>
          <div 
            onClick={() => navigate('/riwayat')}
            className="px-4 py-2 left-[289px] top-[19px] absolute rounded-full inline-flex flex-col justify-center items-center cursor-pointer"
          >
            <div className="flex flex-col justify-start items-start text-blue-950/40 hover:text-blue-950 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div className="pt-1 flex flex-col justify-start items-start">
              <div className="justify-center text-blue-950/40 text-xs font-semibold font-['Inter'] leading-4 tracking-tight">Riwayat</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lapor;
