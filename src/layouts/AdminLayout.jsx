import React from 'react';
import { Outlet } from 'react-router-dom';
import { AdminSidebar } from '../components/dashboard/AdminSidebar';
import { Navbar } from '../components/common/Navbar';

export const AdminLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900">
      <Navbar />
      <div className="flex-1 flex flex-col md:flex-row">
        <AdminSidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
