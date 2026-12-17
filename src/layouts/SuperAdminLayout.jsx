import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import SuperAdminSidebar from '../components/admin/SuperAdminSidebar';
import SuperAdminTopBar from '../components/admin/SuperAdminTopBar';
import { refreshAdminSession } from '../services/superAdminAuthService';

export default function SuperAdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [status, setStatus] = useState('checking'); // 'checking' | 'authenticated' | 'unauthenticated'

  useEffect(() => {
    let active = true;

    async function verifySession() {
      try {
        await refreshAdminSession();
        if (active) {
          setStatus('authenticated');
        }
      } catch {
        if (active) {
          setStatus('unauthenticated');
        }
      }
    }

    verifySession();

    return () => {
      active = false;
    };
  }, []);

  if (status === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-[length:var(--text-small)] font-medium text-muted">
        Verifying admin session...
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-background text-navy">
      <SuperAdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <SuperAdminTopBar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
