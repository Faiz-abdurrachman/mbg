import React from 'react';
import { useNavigate } from 'react-router-dom';

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-96 h-[874px] relative bg-violet-50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="w-96 h-[874px] left-0 top-0 absolute bg-gradient-to-b from-sky-700 to-blue-400 rounded-[39px]">
          <div className="w-52 h-7 left-[98.14px] top-[353px] absolute" />
        </div>
        <div className="w-32 h-28 left-[137px] top-[347px] absolute flex items-center justify-center">
          <svg className="w-32 h-32 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        <div className="w-52 h-7 left-[98px] top-[467px] absolute text-center justify-center text-white text-lg font-bold font-['Inter'] leading-7">Laporan Telah Dikirim</div>
        <div className="left-[90px] top-[495px] absolute text-center justify-center text-white text-xs font-normal font-['Inter'] leading-4">Laporanmu membantu memberi makan<br/> hewan ternak hari ini!</div>
        
        <div 
          onClick={() => navigate('/dashboard')}
          className="w-32 h-16 px-3 py-4 left-[128px] top-[761px] absolute bg-white rounded-[32.50px] inline-flex justify-center items-center gap-2 cursor-pointer transition-transform hover:scale-105 active:scale-95 shadow-lg"
        >
          <div className="text-center justify-center text-black text-xl font-bold font-['Inter'] leading-4">Oke</div>
        </div>
      </div>
    </div>
  );
};

export default Success;
