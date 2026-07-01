import React from 'react';
import { useNavigate } from 'react-router-dom';

const EditAccount = () => {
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
            onClick={() => navigate('/menu')}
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
          
          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-4 mt-2">
            <div className="relative">
              <div className="w-[120px] h-[120px] bg-white rounded-[40px] shadow-sm overflow-hidden p-1 flex justify-center items-center">
                <img className="w-full h-full object-cover rounded-[36px]" src="https://placehold.co/200x200/4facfe/ffffff" alt="Avatar" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-blue-700 rounded-full p-2 border-[3px] border-violet-50 shadow-sm">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>
            <div className="text-blue-700 text-sm font-bold font-['Inter'] uppercase tracking-widest mt-1 cursor-pointer hover:underline">
              Ubah Foto
            </div>
          </div>

          {/* Forms Section */}
          <div className="flex flex-col gap-5">
            
            {/* Nama Lengkap */}
            <div className="flex flex-col gap-2">
              <div className="text-slate-500 text-xs font-black font-['Inter'] uppercase tracking-widest pl-2">Nama Lengkap</div>
              <div className="w-full h-14 bg-white rounded-full shadow-[0px_2px_8px_rgba(35,44,81,0.03)] flex items-center px-6">
                <input type="text" defaultValue="Inces Sari" className="w-full bg-transparent border-none outline-none text-blue-950 text-base font-medium font-['Inter']" />
              </div>
            </div>

            {/* Peran */}
            <div className="flex flex-col gap-2">
              <div className="text-slate-500 text-xs font-black font-['Inter'] uppercase tracking-widest pl-2">Peran</div>
              <div className="w-full h-14 bg-white rounded-full shadow-[0px_2px_8px_rgba(35,44,81,0.03)] flex items-center justify-between px-6 cursor-pointer">
                <div className="text-blue-950/80 text-base font-medium font-['Inter']">Pilih peran</div>
                <svg className="w-5 h-5 text-blue-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>

            {/* Jenis Kelamin */}
            <div className="flex flex-col gap-2">
              <div className="text-slate-500 text-xs font-black font-['Inter'] uppercase tracking-widest pl-2">Jenis Kelamin</div>
              <div className="w-full p-1.5 bg-indigo-50 rounded-full flex items-center gap-1">
                <div className="flex-1 h-11 rounded-full flex justify-center items-center gap-2 cursor-pointer hover:bg-indigo-100/50 transition-colors">
                  <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 11a5 5 0 100-10 5 5 0 000 10zm0 0v8m-4-4h8" />
                  </svg>
                  <div className="text-slate-400 text-sm font-semibold font-['Inter']">Laki-laki</div>
                </div>
                <div className="flex-1 h-11 bg-white rounded-full shadow-sm flex justify-center items-center gap-2 cursor-pointer">
                  <svg className="w-4 h-4 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11a5 5 0 100-10 5 5 0 000 10zm0 0v10m-4-4h8" />
                  </svg>
                  <div className="text-blue-700 text-sm font-bold font-['Inter']">Perempuan</div>
                </div>
              </div>
            </div>

            {/* Nomor Telepon */}
            <div className="flex flex-col gap-2">
              <div className="text-slate-500 text-xs font-black font-['Inter'] uppercase tracking-widest pl-2">Nomor Telepon</div>
              <div className="w-full h-14 bg-white rounded-full shadow-[0px_2px_8px_rgba(35,44,81,0.03)] flex items-center px-6 gap-3">
                <div className="text-slate-500 text-base font-semibold font-['Inter']">+62</div>
                <input type="text" defaultValue="812 3456 7890" className="flex-1 bg-transparent border-none outline-none text-blue-950 text-base font-medium font-['Inter']" />
              </div>
            </div>

            {/* Alamat Dapur */}
            <div className="flex flex-col gap-2">
              <div className="text-slate-500 text-xs font-black font-['Inter'] uppercase tracking-widest pl-2">Alamat Dapur</div>
              <div className="w-full h-28 bg-white rounded-[24px] shadow-[0px_2px_8px_rgba(35,44,81,0.03)] p-6">
                <textarea defaultValue="Jl. Siliwangi, Ringroad Barat, Godean" className="w-full h-full bg-transparent border-none outline-none resize-none text-blue-950 text-base font-medium font-['Inter']" />
              </div>
            </div>

          </div>

          {/* Simpan Perubahan Button */}
          <div className="mt-8 mb-4 flex justify-center">
             <div 
                onClick={() => navigate('/menu')}
                className="w-full py-5 bg-gradient-to-r from-sky-700 to-blue-500 rounded-full flex justify-center items-center shadow-lg cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              >
                <div className="text-white text-lg font-bold font-['Inter']">Simpan Perubahan</div>
              </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EditAccount;
