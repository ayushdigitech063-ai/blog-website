import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import RoleSidebar from '../components/role/RoleSidebar';
import RoleTopBar from '../components/role/RoleTopBar';
import Loader from '../components/ui/Loader';
import { refreshAuthorSession } from '../services/authorAuthService';
import { refreshAdminSession } from '../services/superAdminAuthService';

const BACKEND_ROLE_MAP = {
  admin: 'admin',
  seo_manager: 'seo_manager',
  author: 'author',
};

export default function RoleLayout({ role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    let active = true;
    const backendRole = BACKEND_ROLE_MAP[role] || role;

    async function verifySession() {
      try {
        if (role === 'author') {
          await refreshAuthorSession();
        } else {
          await refreshAdminSession(backendRole);
        }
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
  }, [role]);

  if (status === 'checking') {
    return <Loader fullScreen text="Verifying session..." />;
  }

  if (status === 'unauthenticated') {
    const loginPath = role === 'seo_manager' ? '/seo-manager/login' : `/${role}/login`;
    return <Navigate to={loginPath} replace />;
  }

  return (
    <div className="flex min-h-screen overflow-x-clip bg-background text-navy">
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
