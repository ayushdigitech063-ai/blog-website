import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/index.jsx';
import { checkBackendConnection } from './services/apiClient.js';

export default function App() {
  useEffect(() => {
    checkBackendConnection();
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      <AppRoutes />
    </>
  );
}
