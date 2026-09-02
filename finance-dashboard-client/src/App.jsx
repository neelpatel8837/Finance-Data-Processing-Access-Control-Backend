import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ViewerDashboard from './pages/ViewerDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import AnalystDashboard from './pages/AnalystDashboard';
import { ThemeProvider } from './context/ThemeContext';

const Unauthorized = () => <div className="p-6 text-red-600">Access Denied — You do not have permission.</div>;

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/viewer" element={
            <ProtectedRoute allowedRoles={['VIEWER', 'ANALYST', 'ADMIN']}>
              <ViewerDashboard />
            </ProtectedRoute>
          } />

          <Route path="/analyst" element={
            <ProtectedRoute allowedRoles={['ANALYST', 'ADMIN']}>
              <AnalystDashboard />
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;