import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-96 h-[874px] relative bg-violet-50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="w-96 px-6 py-5 left-0 top-0 absolute inline-flex justify-center items-center gap-40 z-50">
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
        <div className="w-80 pb-10 left-[30px] top-[96px] absolute inline-flex flex-col justify-start items-start">
          <div className="self-stretch flex flex-col justify-start items-start gap-2">
            <div className="self-stretch flex flex-col justify-start items-center">
              <div className="w-72 h-10 text-center justify-center text-blue-950 text-4xl font-extrabold font-['Inter'] leading-10">Selamat Datang</div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-center">
              <div className="w-80 h-12 text-center justify-center text-slate-600 text-base font-medium font-['Inter'] leading-6">Masuk ke akun Anda untuk mulai memantau<br/>daily food waste.</div>
            </div>
          </div>
        </div>
        <div className="w-80 p-8 left-[30px] top-[218px] absolute bg-white rounded-[48px] inline-flex flex-col justify-start items-start gap-6">
          <div className="w-80 h-[560px] left-0 top-0 absolute bg-white/0 rounded-[48px] shadow-[0px_12px_32px_-4px_rgba(35,44,81,0.06)] pointer-events-none" />
          <div className="self-stretch flex flex-col justify-start items-start gap-2 relative z-10">
            <div className="self-stretch px-2 flex flex-col justify-start items-start">
              <div className="self-stretch justify-center text-slate-600 text-sm font-bold font-['Inter'] uppercase leading-5 tracking-wider">ALAMAT EMAIL</div>
            </div>
            <div className="self-stretch h-16 px-6 py-5 bg-indigo-50 rounded-[32px] inline-flex justify-center items-start overflow-hidden">
              <div className="flex-1 inline-flex flex-col justify-start items-start overflow-hidden">
                <div className="self-stretch justify-center text-slate-500/50 text-base font-medium font-['Inter']">nama@email.com</div>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-start gap-2 relative z-10">
            <div className="self-stretch px-2 inline-flex justify-start items-center">
              <div className="flex-1 inline-flex flex-col justify-start items-start">
                <div className="self-stretch justify-center text-slate-600 text-sm font-bold font-['Inter'] uppercase leading-5 tracking-wider">KATA SANDI</div>
              </div>
            </div>
            <div className="self-stretch h-16 px-6 py-5 bg-indigo-50 rounded-[32px] inline-flex justify-center items-start overflow-hidden">
              <div className="flex-1 inline-flex flex-col justify-start items-start overflow-hidden">
                <div className="self-stretch justify-center text-slate-500/50 text-base font-medium font-['Inter']">••••••••</div>
              </div>
            </div>
            <div className="self-stretch px-2 flex flex-col justify-start items-end cursor-pointer">
              <div className="w-28 h-5 text-right justify-center text-sky-700 text-sm font-semibold font-['Inter'] leading-5">Lupa Kata Sandi?</div>
            </div>
          </div>
          <div 
            onClick={() => navigate('/dashboard')}
            className="self-stretch h-20 px-3 py-4 flex flex-col justify-start items-start overflow-hidden relative z-10 cursor-pointer transition-transform hover:scale-105 active:scale-95"
          >
            <div className="self-stretch w-full h-16 pt-4 pb-5 relative bg-gradient-to-b from-sky-700 to-blue-400 rounded-[48px] flex flex-col justify-center items-center">
              <div className="w-64 h-16 left-0 top-0 absolute bg-white/0 rounded-[48px] shadow-[0px_4px_6px_-4px_rgba(0,88,187,0.20)] shadow-[0px_10px_15px_-3px_rgba(0,88,187,0.20)]" />
              <div className="text-center justify-center text-indigo-50 text-lg font-bold font-['Inter'] leading-7">Masuk</div>
            </div>
          </div>
          <div className="self-stretch py-4 inline-flex justify-start items-center relative z-10">
            <div className="flex-1 h-px bg-indigo-100" />
            <div className="px-4 inline-flex flex-col justify-start items-start">
              <div className="w-44 h-5 justify-center text-slate-500 text-sm font-bold font-['Inter'] uppercase leading-5 tracking-wider">ATAU MASUK DENGAN</div>
            </div>
            <div className="flex-1 h-px bg-indigo-100" />
          </div>
          <div className="self-stretch inline-flex justify-center items-start gap-4 relative z-10">
            <div className="w-14 h-14 bg-indigo-50 rounded-[32px] flex justify-center items-center cursor-pointer hover:bg-indigo-100">
              <img className="w-6 h-6" src="https://placehold.co/24x24" alt="Apple" />
            </div>
            <div className="w-14 h-14 bg-indigo-50 rounded-[32px] flex justify-center items-center cursor-pointer hover:bg-indigo-100">
              <img className="w-7 h-7" src="https://placehold.co/28x28" alt="Google" />
            </div>
            <div className="w-14 h-14 bg-indigo-50 rounded-[32px] flex justify-center items-center cursor-pointer hover:bg-indigo-100">
              <img className="w-6 h-6" src="https://placehold.co/24x24" alt="Facebook" />
            </div>
          </div>
        </div>
        <div className="w-80 pt-12 pb-8 left-[30px] top-[756px] absolute inline-flex flex-col justify-start items-start z-10">
          <div className="self-stretch inline-flex justify-center items-start gap-1">
            <div className="h-6 text-center justify-center text-slate-600 text-base font-medium font-['Inter'] leading-6">Belum punya akun? </div>
            <div className="h-6 text-center justify-center text-sky-700 text-base font-bold font-['Inter'] leading-6 cursor-pointer hover:underline">Daftar di sini</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
