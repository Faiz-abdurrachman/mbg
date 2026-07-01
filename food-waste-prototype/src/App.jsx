import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Lapor from './pages/Lapor';
import Riwayat from './pages/Riwayat';
import Menu from './pages/Menu';
import EditAccount from './pages/EditAccount';
import Notifications from './pages/Notifications';
import Success from './pages/Success';

function App() {
  return (
    <Router>
      <div className="w-full h-full relative font-sans text-slate-800 bg-[#F7F5FF]">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lapor" element={<Lapor />} />
          <Route path="/riwayat" element={<Riwayat />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/edit-account" element={<EditAccount />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
