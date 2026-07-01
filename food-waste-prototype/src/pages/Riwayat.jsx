import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Riwayat = () => {
  const navigate = useNavigate();
  const [viewType, setViewType] = useState('list'); // 'list' or 'grid'

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-96 h-[874px] relative bg-violet-50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* Toggle View Header */}
        <div className="w-80 h-10 left-[25px] top-[126px] absolute z-20 inline-flex justify-between items-center">
          <div className="inline-flex flex-col justify-start items-start">
            <div className="w-56 h-7 justify-center text-blue-950 text-lg font-bold font-['Inter'] leading-7">Menunggu Penjemputan</div>
          </div>
          <div className="w-32 h-8 relative bg-violet-100 rounded-[10px]">
            {/* List Toggle */}
            <div 
              onClick={() => setViewType('list')}
              className={`w-16 h-6 left-[3px] top-[3px] absolute rounded-md cursor-pointer flex items-center justify-center transition-all ${viewType === 'list' ? 'bg-white shadow-[0px_1px_4px_0px_rgba(80,90,180,0.14)]' : ''}`}
            >
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 relative">
                  <div className={`w-3 h-[2.50px] left-0 top-0 absolute ${viewType === 'list' ? 'bg-blue-950' : 'bg-slate-600'}`} />
                  <div className={`w-3 h-[2.50px] left-0 top-[5.20px] absolute ${viewType === 'list' ? 'bg-blue-950' : 'bg-slate-600'}`} />
                  <div className={`w-3 h-[2.50px] left-0 top-[10.50px] absolute ${viewType === 'list' ? 'bg-blue-950' : 'bg-slate-600'}`} />
                </div>
                <div className={`text-xs font-bold font-['Inter'] ${viewType === 'list' ? 'text-blue-950' : 'text-slate-600'}`}>List</div>
              </div>
            </div>
            {/* Grid Toggle */}
            <div 
              onClick={() => setViewType('grid')}
              className={`w-16 h-6 left-[61px] top-[3px] absolute rounded-md cursor-pointer flex items-center justify-center transition-all ${viewType === 'grid' ? 'bg-white shadow-[0px_1px_4px_0px_rgba(80,90,180,0.14)]' : ''}`}
            >
              <div className="flex items-center gap-1.5 pl-1">
                <div className="w-3 h-3 relative">
                  <div className={`w-1.5 h-1.5 left-0 top-0 absolute ${viewType === 'grid' ? 'bg-blue-950' : 'bg-slate-600'}`} />
                  <div className={`w-1.5 h-1.5 left-[7.50px] top-0 absolute ${viewType === 'grid' ? 'bg-blue-950' : 'bg-slate-600'}`} />
                  <div className={`w-1.5 h-1.5 left-0 top-[7.50px] absolute ${viewType === 'grid' ? 'bg-blue-950' : 'bg-slate-600'}`} />
                  <div className={`w-1.5 h-1.5 left-[7.50px] top-[7.50px] absolute ${viewType === 'grid' ? 'bg-blue-950' : 'bg-slate-600'}`} />
                </div>
                <div className={`text-xs font-bold font-['Inter'] ${viewType === 'grid' ? 'text-blue-950' : 'text-slate-600'}`}>Grid</div>
              </div>
            </div>
          </div>
        </div>

        {viewType === 'list' ? (
          /* List View Content */
          <div className="w-80 h-[632px] left-[25px] top-[166px] absolute overflow-y-auto no-scrollbar pb-32">
            
            <div className="w-full p-5 mb-4 bg-white rounded-[32px] inline-flex justify-start items-center gap-4">
              <div className="w-10 h-12 bg-indigo-50 rounded-2xl flex justify-center items-center">
                <div className="w-5 h-3.5 bg-slate-600 mask-scooter" />
              </div>
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
                <div className="text-blue-950 text-base font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #102</div>
                <div className="opacity-70 text-slate-600 text-xs font-normal font-['Inter'] leading-4">Sisa Nasi • 13:45</div>
              </div>
              <div className="px-3 py-1 bg-orange-100 rounded-[10px] flex justify-center items-center">
                <div className="text-center w-full text-orange-700 text-[10px] font-black font-['Inter'] uppercase leading-4 tracking-wide">Menunggu<br/>Penjemputan</div>
              </div>
            </div>

            <div className="w-full p-5 mb-4 bg-white rounded-[32px] inline-flex justify-start items-center gap-4">
              <div className="w-10 h-12 bg-indigo-50 rounded-2xl flex justify-center items-center">
                <div className="w-5 h-3.5 bg-slate-600 mask-scooter" />
              </div>
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
                <div className="text-blue-950 text-base font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #103</div>
                <div className="opacity-70 text-slate-600 text-xs font-normal font-['Inter'] leading-4">Lain-lain (Organik) • 13:45</div>
              </div>
              <div className="px-3 py-1 bg-orange-100 rounded-[10px] flex justify-center items-center">
                <div className="text-center w-full text-orange-700 text-[10px] font-black font-['Inter'] uppercase leading-4 tracking-wide">Menunggu<br/>Penjemputan</div>
              </div>
            </div>

            <div className="w-full p-5 mb-8 bg-white rounded-[32px] inline-flex justify-start items-center gap-4">
              <div className="w-10 h-12 bg-indigo-50 rounded-2xl flex justify-center items-center">
                <div className="w-5 h-3.5 bg-slate-600 mask-scooter" />
              </div>
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
                <div className="text-blue-950 text-base font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #104</div>
                <div className="opacity-70 text-slate-600 text-xs font-normal font-['Inter'] leading-4">Sisa Sayur • 13:45</div>
              </div>
              <div className="px-3 py-1 bg-orange-100 rounded-[10px] flex justify-center items-center">
                <div className="text-center w-full text-orange-700 text-[10px] font-black font-['Inter'] uppercase leading-4 tracking-wide">Menunggu<br/>Penjemputan</div>
              </div>
            </div>

            <div className="w-56 h-7 mb-4 text-blue-950 text-lg font-bold font-['Inter'] leading-7">Sudah Diambil</div>

            <div className="w-full p-5 mb-4 bg-white rounded-[32px] inline-flex justify-start items-center gap-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex justify-center items-center">
                <div className="w-5 h-5 bg-slate-600 rounded-full flex items-center justify-center"><div className="w-2.5 h-1.5 border-b-2 border-l-2 border-white transform -rotate-45 -translate-y-0.5"></div></div>
              </div>
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
                <div className="text-blue-950 text-base font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #101</div>
                <div className="opacity-70 text-slate-600 text-xs font-normal font-['Inter'] leading-4">Sisa Buah • 09:20</div>
              </div>
              <div className="px-3 py-1 bg-green-100 rounded-full inline-flex flex-col justify-start items-start">
                <div className="text-center w-full text-green-700 text-[10px] font-black font-['Inter'] uppercase leading-4 tracking-wide">Sudah Diambil</div>
              </div>
            </div>

            <div className="w-full p-5 mb-4 opacity-70 bg-white rounded-[32px] inline-flex justify-start items-center gap-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex justify-center items-center">
                <div className="w-4 h-4 bg-slate-600 rounded-full flex items-center justify-center"><div className="w-2 h-2 border-2 border-white border-t-transparent rounded-full"></div></div>
              </div>
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
                <div className="text-blue-950 text-base font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #099</div>
                <div className="opacity-70 text-slate-600 text-xs font-normal font-['Inter'] leading-4">Kemarin • 18:00</div>
              </div>
              <div className="px-3 py-1 bg-green-100 rounded-full inline-flex flex-col justify-start items-start">
                <div className="text-center w-full text-green-700 text-[10px] font-black font-['Inter'] uppercase leading-4 tracking-wide">Sudah Diambil</div>
              </div>
            </div>

            <div className="w-full p-5 mb-4 opacity-70 bg-white rounded-[32px] inline-flex justify-start items-center gap-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex justify-center items-center">
                <div className="w-4 h-4 bg-slate-600 rounded-full flex items-center justify-center"><div className="w-2 h-2 border-2 border-white border-t-transparent rounded-full"></div></div>
              </div>
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
                <div className="text-blue-950 text-base font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #098</div>
                <div className="opacity-70 text-slate-600 text-xs font-normal font-['Inter'] leading-4">Kemarin • 16:00</div>
              </div>
              <div className="px-3 py-1 bg-green-100 rounded-full inline-flex flex-col justify-start items-start">
                <div className="text-center w-full text-green-700 text-[10px] font-black font-['Inter'] uppercase leading-4 tracking-wide">Sudah Diambil</div>
              </div>
            </div>
            
          </div>
        ) : (
          /* Grid View Content */
          <div className="w-80 h-[632px] left-[25px] top-[166px] absolute overflow-y-auto no-scrollbar pb-32">
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="w-full h-48 p-5 bg-white rounded-[32px] inline-flex flex-col justify-center items-start gap-2.5">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl inline-flex justify-center items-center">
                  <div className="w-5 h-3.5 bg-slate-600 mask-scooter" />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                  <div className="text-blue-950 text-xs font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #102</div>
                  <div className="opacity-70 text-slate-600 text-[10px] font-normal font-['Inter'] leading-4">Sisa Nasi • 13:45</div>
                </div>
                <div className="w-full px-1 py-1 bg-orange-100 rounded-[10px] inline-flex justify-center items-center">
                  <div className="text-center text-orange-700 text-[9px] font-black font-['Inter'] uppercase leading-3 tracking-wide">Menunggu<br/>Penjemputan</div>
                </div>
              </div>

              <div className="w-full h-48 p-5 bg-white rounded-[32px] inline-flex flex-col justify-center items-start gap-2.5">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl inline-flex justify-center items-center">
                  <div className="w-5 h-3.5 bg-slate-600 mask-scooter" />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                  <div className="text-blue-950 text-xs font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #103</div>
                  <div className="opacity-70 text-slate-600 text-[10px] font-normal font-['Inter'] leading-4">Lain-lain • 13:45</div>
                </div>
                <div className="w-full px-1 py-1 bg-orange-100 rounded-[10px] inline-flex justify-center items-center">
                  <div className="text-center text-orange-700 text-[9px] font-black font-['Inter'] uppercase leading-3 tracking-wide">Menunggu<br/>Penjemputan</div>
                </div>
              </div>

              <div className="w-full h-48 p-5 bg-white rounded-[32px] inline-flex flex-col justify-center items-start gap-2.5">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl inline-flex justify-center items-center">
                  <div className="w-5 h-3.5 bg-slate-600 mask-scooter" />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                  <div className="text-blue-950 text-xs font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #104</div>
                  <div className="opacity-70 text-slate-600 text-[10px] font-normal font-['Inter'] leading-4">Sisa Sayur • 13:45</div>
                </div>
                <div className="w-full px-1 py-1 bg-orange-100 rounded-[10px] inline-flex justify-center items-center">
                  <div className="text-center text-orange-700 text-[9px] font-black font-['Inter'] uppercase leading-3 tracking-wide">Menunggu<br/>Penjemputan</div>
                </div>
              </div>
            </div>

            <div className="w-56 h-7 mb-4 text-blue-950 text-lg font-bold font-['Inter'] leading-7">Sudah Diambil</div>

            <div className="grid grid-cols-2 gap-4">
              <div className="w-full h-40 p-5 bg-white rounded-[32px] inline-flex flex-col justify-center items-start gap-2.5">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl inline-flex justify-center items-center">
                  <div className="w-5 h-5 bg-slate-600 rounded-full flex items-center justify-center"><div className="w-2.5 h-1.5 border-b-2 border-l-2 border-white transform -rotate-45 -translate-y-0.5"></div></div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                  <div className="text-blue-950 text-xs font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #101</div>
                  <div className="opacity-70 text-slate-600 text-[10px] font-normal font-['Inter'] leading-4">Sisa Buah • 09:20</div>
                </div>
                <div className="w-full py-1 bg-green-100 rounded-full flex justify-center items-center">
                  <div className="text-green-700 text-[9px] font-black font-['Inter'] uppercase leading-3 tracking-wide">Sudah Diambil</div>
                </div>
              </div>

              <div className="w-full h-40 p-5 opacity-70 bg-white rounded-[32px] inline-flex flex-col justify-center items-start gap-2.5">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl inline-flex justify-center items-center">
                  <div className="w-4 h-4 bg-slate-600 rounded-full flex items-center justify-center"><div className="w-2 h-2 border-2 border-white border-t-transparent rounded-full"></div></div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                  <div className="text-blue-950 text-xs font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #099</div>
                  <div className="opacity-70 text-slate-600 text-[10px] font-normal font-['Inter'] leading-4">Kemarin • 18:00</div>
                </div>
                <div className="w-full py-1 bg-green-100 rounded-full flex justify-center items-center">
                  <div className="text-green-700 text-[9px] font-black font-['Inter'] uppercase leading-3 tracking-wide">Sudah Diambil</div>
                </div>
              </div>
              
              <div className="w-full h-40 p-5 opacity-70 bg-white rounded-[32px] inline-flex flex-col justify-center items-start gap-2.5">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl inline-flex justify-center items-center">
                  <div className="w-4 h-4 bg-slate-600 rounded-full flex items-center justify-center"><div className="w-2 h-2 border-2 border-white border-t-transparent rounded-full"></div></div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                  <div className="text-blue-950 text-xs font-bold font-['Inter'] leading-4">Pengiriman<br/>Batch #098</div>
                  <div className="opacity-70 text-slate-600 text-[10px] font-normal font-['Inter'] leading-4">Kemarin • 16:00</div>
                </div>
                <div className="w-full py-1 bg-green-100 rounded-full flex justify-center items-center">
                  <div className="text-green-700 text-[9px] font-black font-['Inter'] uppercase leading-3 tracking-wide">Sudah Diambil</div>
                </div>
              </div>
            </div>
            
          </div>
        )}

        <div className="w-96 h-32 left-0 top-[-1px] absolute bg-violet-50/80 backdrop-blur-md z-10" />
        <div className="w-52 h-11 left-[25px] top-[62px] absolute z-20">
          <div className="w-10 h-10 left-0 top-[1.50px] absolute bg-blue-400 rounded-full shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline outline-2 outline-offset-[-2px] outline-white inline-flex justify-center items-center overflow-hidden">
            <img className="flex-1 self-stretch relative" src="https://placehold.co/36x36/4facfe/ffffff" alt="Avatar" />
          </div>
          <div className="left-[80px] top-[7px] absolute inline-flex flex-col justify-start items-start">
            <div className="w-48 h-7 justify-center text-blue-950 text-xl font-bold font-['Inter'] leading-7">Riwayat</div>
          </div>
        </div>
        <div 
          onClick={() => navigate('/notifications')}
          className="w-10 h-10 left-[331px] top-[65px] absolute bg-white rounded-full shadow-sm z-20 flex items-center justify-center cursor-pointer"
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
        <div data-property-1="Variant4" className="w-96 h-28 left-0 top-[768px] absolute bg-white/80 rounded-tl-[40px] rounded-tr-[40px] shadow-[0px_-8px_32px_0px_rgba(35,44,81,0.08)] backdrop-blur-[20px] z-50">
          <div className="w-32 h-16 px-6 py-2 left-[267px] top-[13px] absolute bg-gradient-to-br from-sky-700 to-blue-400 rounded-full inline-flex flex-col justify-center items-center shadow-[0px_4px_6px_-4px_rgba(59,130,246,0.30)] shadow-[0px_10px_15px_-3px_rgba(59,130,246,0.30)]">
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
          <div className="px-4 py-2 left-[289px] top-[19px] absolute rounded-full inline-flex flex-col justify-center items-center cursor-pointer">
            <div className="flex flex-col justify-start items-start text-white">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div className="pt-1 flex flex-col justify-start items-start">
              <div className="justify-center text-white text-xs font-semibold font-['Inter'] leading-4 tracking-tight">Riwayat</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Riwayat;
