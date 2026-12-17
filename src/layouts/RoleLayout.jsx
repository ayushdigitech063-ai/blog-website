import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import RoleSidebar from '../components/role/RoleSidebar';
import RoleTopBar from '../components/role/RoleTopBar';

export default function RoleLayout({ role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background text-navy">
      <RoleSidebar
        role={role}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <RoleTopBar role={role} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
