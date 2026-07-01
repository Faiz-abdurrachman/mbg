import React from 'react';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-96 h-[874px] relative bg-violet-50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* Header Area to cover top part */}
        <div className="w-96 h-32 left-0 top-0 absolute bg-white z-10" />
        
        <div className="w-96 h-[874px] left-0 top-[100px] absolute bg-white rounded-t-[29px] shadow-[0px_-8px_32px_0px_rgba(35,44,81,0.08)] z-20" />
        
        <div className="h-9 left-[83px] top-[129.78px] absolute inline-flex flex-col justify-start items-start z-30">
          <div className="w-48 h-7 text-center justify-center text-blue-950 text-xl font-bold font-['Inter'] leading-7">Pusat Notifikasi</div>
        </div>
        
        <div className="w-12 h-12 left-[162px] top-[376px] absolute z-30 flex items-center justify-center">
          <svg className="w-12 h-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </div>
        
        <div className="w-60 h-7 left-[68px] top-[441px] absolute text-center justify-center text-blue-950/20 text-base font-normal font-['Inter'] leading-5 z-30">
          Tidak ada<br/>pemberitahuan terbaru
        </div>

        {/* Back Button */}
        <div 
          onClick={() => navigate(-1)}
          className="w-10 h-10 p-2.5 left-[20px] top-[55px] absolute inline-flex flex-col justify-center items-center cursor-pointer z-50 text-blue-950"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
