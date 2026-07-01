import React from 'react';
import { useNavigate } from 'react-router-dom';

const Menu = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-96 h-[874px] relative bg-violet-50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col">
        
        {/* Status Bar Mock */}
        <div className="w-full px-6 py-5 inline-flex justify-between items-center z-50">
          <div className="text-black text-base font-['SF_Pro'] leading-5 font-semibold">9:41</div>
          <div className="flex justify-center items-center gap-1.5">
            <div className="w-5 h-3 bg-black" />
            <div className="w-4 h-3 bg-black" />
            <div className="w-7 h-3 relative">
              <div className="w-6 h-3 left-0 top-0 absolute opacity-30 rounded border border-black" />
              <div className="w-[1.33px] h-1 left-[26px] top-[4.50px] absolute opacity-40 bg-black" />
              <div className="w-5 h-2 left-[2px] top-[2px] absolute bg-black rounded-sm" />
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="w-full px-6 flex items-center justify-center relative mb-6">
          <div 
            onClick={() => navigate('/dashboard')}
            className="absolute left-6 cursor-pointer"
          >
            <svg className="w-6 h-6 text-blue-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </div>
          <div className="text-blue-950 text-xl font-bold font-['Inter'] leading-7">Menu</div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8 flex flex-col gap-6">
          
          {/* Blue ID Card */}
          <div className="w-full bg-gradient-to-br from-blue-500 via-blue-400 to-blue-600 rounded-[32px] p-6 shadow-lg flex justify-between items-center relative overflow-hidden">
            {/* Glossy overlay effect */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/20 rounded-full blur-[40px]" />
            
            <div className="flex flex-col gap-1 z-10">
              <div className="text-white text-2xl font-black font-['Inter'] leading-7">Inces Sari</div>
              <div className="text-white text-sm font-normal font-['Inter'] mb-3">Lolly Cafe</div>
              <div className="w-12 h-px bg-white/50 mb-3" />
              <div className="px-3 py-1 bg-white/20 rounded-full inline-flex justify-center items-center w-max">
                <div className="text-white text-[10px] font-bold font-['Inter'] uppercase tracking-widest">ID: 6402957</div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 z-10">
              <div className="w-20 h-20 bg-white rounded-2xl p-1 relative shadow-md">
                <img className="w-full h-full object-cover rounded-xl" src="https://placehold.co/100x100/4facfe/ffffff" alt="Avatar" />
                <div className="absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-1 border-2 border-white">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" /></svg>
                </div>
              </div>
              <div className="text-white text-[11px] font-bold font-['Inter']">Admin Resto</div>
            </div>
          </div>

          {/* Settings Menu */}
          <div className="flex flex-col gap-3">
            <div className="text-slate-400 text-xs font-black font-['Inter'] uppercase tracking-[2px] ml-2">PENGATURAN</div>
            <div className="w-full bg-white rounded-[32px] shadow-[0px_4px_16px_rgba(35,44,81,0.03)] flex flex-col overflow-hidden">
              
              <div 
                onClick={() => navigate('/edit-account')}
                className="w-full p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-100"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-50 rounded-full flex justify-center items-center">
                    <svg className="w-5 h-5 text-sky-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  </div>
                  <div className="text-blue-950 text-base font-bold font-['Inter']">Informasi Akun</div>
                </div>
                <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </div>

              <div className="w-full p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-full flex justify-center items-center">
                    <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                  </div>
                  <div className="text-blue-950 text-base font-bold font-['Inter']">Pengaturan Notifikasi</div>
                </div>
                <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </div>

              <div className="w-full p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-full flex justify-center items-center">
                    <svg className="w-5 h-5 text-purple-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div className="text-blue-950 text-base font-bold font-['Inter']">Bantuan & Dukungan</div>
                </div>
                <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </div>

              <div className="w-full p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex justify-center items-center">
                    <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  </div>
                  <div className="text-blue-950 text-base font-bold font-['Inter']">Syarat & Ketentuan</div>
                </div>
                <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </div>

            </div>
          </div>

          <div className="mt-2 flex flex-col gap-6">
            <div 
              onClick={() => navigate('/')}
              className="w-full py-4 bg-red-50 rounded-[32px] flex justify-center items-center gap-3 cursor-pointer hover:bg-red-100 transition-colors shadow-[0px_4px_16px_rgba(239,68,68,0.05)]"
            >
              <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              <div className="text-red-600 text-base font-bold font-['Inter']">Keluar Akun</div>
            </div>

            <div className="text-center text-slate-400/80 text-[11px] font-medium font-['Inter']">
              Versi Aplikasi 2.4.0 (Build 2023)
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Menu;
