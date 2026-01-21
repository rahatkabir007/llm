import { Navigate, Route, Routes } from 'react-router-dom';

import AppLayout from './layout/AppLayout';


function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}

export default App;
