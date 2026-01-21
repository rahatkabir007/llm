import { Navigate, Route, Routes } from 'react-router-dom';

import { AdminPage } from '../modules/admin/AdminPage';
import { InboxPage } from '../modules/inbox/InboxPage';
import { LoginPage } from '../modules/auth/LoginPage';
import AppLayout from './layout/AppLayout';
import ProtectedRoute from '../shared/ui/ProtectedRoute';

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <InboxPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}

export default App;
