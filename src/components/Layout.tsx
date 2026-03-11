import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import MobileBottomNav from './MobileBottomNav';
import ChatSupport from './ChatSupport';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
  const { logout } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F7FB]">
      <Navbar onLogout={logout} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-y-auto w-full max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </div>

      <ChatSupport />
      <MobileBottomNav />
    </div>
  );
};

export default Layout;
