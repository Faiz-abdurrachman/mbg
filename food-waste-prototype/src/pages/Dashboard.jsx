import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-96 h-[874px] relative bg-violet-50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="w-96 h-[632px] px-6 left-0 top-[122px] absolute inline-flex flex-col justify-start items-start gap-8 z-10">
          <div className="self-stretch p-8 relative bg-white rounded-[48px] shadow-[0px_12px_32px_-4px_rgba(35,44,81,0.06)] flex flex-col justify-start items-start overflow-hidden">
            <div className="w-48 h-48 left-[208px] top-[-48px] absolute bg-sky-700/5 rounded-full blur-[32px]" />
            <div className="self-stretch flex flex-col justify-start items-center gap-8">
              <div className="self-stretch flex flex-col justify-start items-start gap-4 z-10">
                <div className="self-stretch flex flex-col justify-start items-start">
                  <div className="self-stretch justify-center text-blue-950 text-2xl font-extrabold font-['Inter'] leading-8">Waste Reduction Impact</div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start">
                  <div className="self-stretch justify-center text-slate-600 text-base font-normal font-['Inter'] leading-6">Kontribusi dapur Anda bulan ini<br/>sangat membantu mengurangi jejak<br/>karbon lokal.</div>
                </div>
                <div className="self-stretch inline-flex justify-start items-baseline gap-2">
                  <div className="justify-center text-sky-700 text-4xl font-black font-['Inter'] leading-10">84%</div>
                  <div className="justify-center text-slate-600 text-sm font-semibold font-['Inter'] leading-5">Efisiensi</div>
                </div>
              </div>
              <div className="w-32 h-32 relative flex justify-center items-center">
                <svg className="w-32 h-32 transform -rotate-90 drop-shadow-sm" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#F1F5F9" strokeWidth="12" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#0369A1" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="40.192" strokeLinecap="round" />
                </svg>
                <div className="absolute text-center flex flex-col items-center">
                   <div className="w-6 h-6 bg-sky-700 rounded-bl-[10px] rounded-tr-[10px] transform rotate-45 flex items-center justify-center">
                     <div className="w-2.5 h-2.5 bg-white rounded-bl-[4px] rounded-tr-[4px]" />
                   </div>
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="self-stretch inline-flex justify-between items-center">
              <div className="inline-flex flex-col justify-start items-start">
                <div className="h-7 justify-center text-blue-950 text-lg font-bold font-['Inter'] leading-7">Total Saved This Month</div>
              </div>
              <div className="inline-flex flex-col justify-start items-start">
                <div className="h-4 justify-center text-sky-700 text-xs font-bold font-['Inter'] uppercase leading-4 tracking-wide">Maret 2024</div>
              </div>
            </div>
            <div className="self-stretch flex justify-between items-start gap-3">
              <div className="flex-1 p-5 bg-white rounded-[32px] flex flex-col justify-center items-center">
                <div className="w-10 h-11 pb-1 flex flex-col justify-start items-start">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex justify-center items-center">
                    <div className="w-4 h-4 bg-amber-700 rounded-sm grid grid-cols-2 gap-0.5 p-0.5"><div className="bg-amber-100 rounded-full"/><div className="bg-amber-100 rounded-full"/><div className="bg-amber-100 rounded-full"/><div className="bg-amber-100 rounded-full"/></div>
                  </div>
                </div>
                <div className="pt-2 flex flex-col justify-start items-start">
                  <div className="h-7 text-center justify-center text-blue-950 text-xl font-black font-['Inter'] leading-7">12.5</div>
                </div>
                <div className="pt-2 flex flex-col justify-start items-start">
                  <div className="h-3.5 text-center justify-center text-slate-600 text-[10px] font-bold font-['Inter'] uppercase leading-4">Nasi (Kg)</div>
                </div>
              </div>
              <div className="flex-1 p-5 bg-white rounded-[32px] flex flex-col justify-center items-center">
                <div className="w-10 h-11 pb-1 flex flex-col justify-start items-start">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex justify-center items-center">
                    <div className="w-3.5 h-5 bg-green-700 rounded-full" />
                  </div>
                </div>
                <div className="pt-2 flex flex-col justify-start items-start">
                  <div className="h-7 text-center justify-center text-blue-950 text-xl font-black font-['Inter'] leading-7">8.2</div>
                </div>
                <div className="pt-2 flex flex-col justify-start items-start">
                  <div className="h-3.5 text-center justify-center text-slate-600 text-[10px] font-bold font-['Inter'] uppercase leading-4">Sayur (Kg)</div>
                </div>
              </div>
              <div className="flex-1 p-5 bg-white rounded-[32px] flex flex-col justify-center items-center">
                <div className="w-10 h-11 pb-1 flex flex-col justify-start items-start">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex justify-center items-center">
                    <div className="w-4 h-4 bg-red-700 transform rotate-45 flex items-center justify-center gap-0.5"><div className="w-0.5 h-full bg-red-100"/><div className="w-full h-0.5 bg-red-100 absolute"/></div>
                  </div>
                </div>
                <div className="pt-2 flex flex-col justify-start items-start">
                  <div className="h-7 text-center justify-center text-blue-950 text-xl font-black font-['Inter'] leading-7">4.9</div>
                </div>
                <div className="pt-2 flex flex-col justify-start items-start">
                  <div className="h-3.5 text-center justify-center text-slate-600 text-[10px] font-bold font-['Inter'] uppercase leading-4">Daging (Kg)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-96 h-32 left-0 top-[1px] absolute bg-violet-50/80 backdrop-blur-md z-20" />
        <div 
          onClick={() => navigate('/menu')}
          className="w-52 h-11 left-[26px] top-[64px] absolute z-30 cursor-pointer"
        >
          <div className="w-10 h-10 left-0 top-[1.50px] absolute bg-blue-400 rounded-full shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline outline-2 outline-offset-[-2px] outline-white inline-flex justify-center items-center overflow-hidden">
            <img className="flex-1 self-stretch relative" src="https://placehold.co/36x36/4facfe/ffffff" alt="Avatar" />
          </div>
          <div className="left-[52px] top-0 absolute inline-flex flex-col justify-start items-start w-[150px]">
            <div className="self-stretch opacity-60 flex flex-col justify-start items-start">
              <div className="justify-center text-slate-600 text-[10px] font-bold font-['Inter'] uppercase leading-4 tracking-wide whitespace-nowrap">Lolly cafe</div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start">
              <div className="justify-center text-blue-950 text-base font-bold font-['Inter'] leading-7 whitespace-nowrap">Halo, Inces Sari!</div>
            </div>
          </div>
        </div>
        <div 
          onClick={() => navigate('/notifications')}
          className="w-10 h-10 left-[332px] top-[67px] absolute bg-white rounded-full shadow-sm z-30 flex items-center justify-center cursor-pointer"
        >
          <svg className="w-5 h-5 text-sky-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </div>
        <div className="w-96 px-6 py-5 left-0 top-0 absolute inline-flex justify-center items-center gap-40 z-30">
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
        <div data-property-1="Variant2" className="w-96 h-28 left-0 top-[768px] absolute bg-white/80 rounded-tl-[40px] rounded-tr-[40px] shadow-[0px_-8px_32px_0px_rgba(35,44,81,0.08)] backdrop-blur-[20px] z-40">
          <div className="w-32 h-16 px-6 py-2 left-[14px] top-[13px] absolute bg-gradient-to-br from-sky-700 to-blue-400 rounded-full inline-flex flex-col justify-center items-center shadow-[0px_4px_6px_-4px_rgba(59,130,246,0.30)] shadow-[0px_10px_15px_-3px_rgba(59,130,246,0.30)]">
          </div>
          <div className="w-20 px-4 py-2 left-[35px] top-[19px] absolute rounded-full inline-flex flex-col justify-center items-center cursor-pointer">
            <div className="flex flex-col justify-start items-start text-white">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            </div>
            <div className="pt-1 flex flex-col justify-start items-start">
              <div className="justify-center text-white text-xs font-semibold font-['Inter'] leading-4 tracking-tight">Dashboard</div>
            </div>
          </div>
          <div 
            onClick={() => navigate('/lapor')}
            className="px-4 py-2 left-[162px] top-[18px] absolute rounded-full inline-flex flex-col justify-center items-center cursor-pointer"
          >
            <div className="flex flex-col justify-start items-start text-blue-950/40 hover:text-blue-950 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </div>
            <div className="pt-1 flex flex-col justify-start items-start">
              <div className="justify-center text-blue-950/40 text-xs font-semibold font-['Inter'] leading-4 tracking-tight">Lapor</div>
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

export default Dashboard;
