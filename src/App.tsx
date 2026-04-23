import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/src/hooks/useAuth';
import ProtectedRoute from '@/src/components/ProtectedRoute';
import AppLayout from '@/src/components/AppLayout';

// Pages
import LandingPage from '@/src/pages/LandingPage';
import LoginPage from '@/src/pages/LoginPage';
import DashboardPage from '@/src/pages/DashboardPage';
import StudentsPage from '@/src/pages/StudentsPage';
import UserManagementPage from '@/src/pages/UserManagementPage';
import EmployeeAttendancePage from '@/src/pages/EmployeeAttendancePage';
import StudentAttendancePage from '@/src/pages/StudentAttendancePage';

// Placeholder components for other pages (to be implemented)
const Placeholder = ({ title }: { title: string }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 min-h-[400px] flex items-center justify-center">
    <div className="text-center">
      <h2 className="text-2xl font-bold text-primary mb-2">{title}</h2>
      <p className="text-neutral-500 font-medium">Halaman ini sedang dalam tahap pengembangan.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Application Routes */}
          <Route 
            path="/app" 
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="absensi-karyawan" element={<EmployeeAttendancePage />} />
            <Route 
              path="absensi-siswa" 
              element={
                <ProtectedRoute role={['admin', 'guru']}>
                  <StudentAttendancePage />
                </ProtectedRoute>
              } 
            />
            <Route path="rekap">
              <Route 
                path="karyawan" 
                element={
                  <ProtectedRoute role="admin">
                    <Placeholder title="Rekap Absensi Karyawan" />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="siswa" 
                element={
                  <ProtectedRoute role={['admin', 'guru']}>
                    <Placeholder title="Rekap Absensi Siswa" />
                  </ProtectedRoute>
                } 
              />
            </Route>
            <Route 
              path="siswa" 
              element={
                <ProtectedRoute role="admin">
                  <StudentsPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="users" 
              element={
                <ProtectedRoute role="admin">
                  <UserManagementPage />
                </ProtectedRoute>
              } 
            />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}


