import { useEffect } from 'react';
import AppRoutes from './routes/index.jsx';
import { checkBackendConnection } from './services/apiClient.js';

export default function App() {
  useEffect(() => {
    checkBackendConnection();
  }, []);

  return <AppRoutes />;
}
