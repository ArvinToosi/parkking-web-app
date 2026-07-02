import { Routes, Route, useLocation, Navigate, Outlet } from 'react-router-dom';
import { useApp } from './context/AppContext';
import StatusBar from './components/StatusBar';
import BottomNav from './components/BottomNav';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import ReservePage from './pages/ReservePage';
import ReservationsPage from './pages/ReservationsPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import PaymentsPage from './pages/PaymentsPage';
import ActivityPage from './pages/ActivityPage';
import VehiclesPage from './pages/VehiclesPage';
import EditProfilePage from './pages/EditProfilePage';
import SupportPage from './pages/SupportPage';
import FavoritesPage from './pages/FavoritesPage';
import SecurityPage from './pages/SecurityPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';

import AdminLoginPage from './admin/AdminLoginPage';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminParkings from './admin/AdminParkings';
import AdminSessions from './admin/AdminSessions';
import AdminReservations from './admin/AdminReservations';
import AdminViolations from './admin/AdminViolations';
import AdminUsers from './admin/AdminUsers';
import AdminReports from './admin/AdminReports';
import AdminSettings from './admin/AdminSettings';

const navRoutes = ['/', '/reservations', '/profile', '/settings'];

function RequireAuth() {
  const { auth } = useApp();
  const location = useLocation();
  if (!auth.isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  return <Outlet />;
}

// The admin area is only reachable via the dedicated /admin-login page —
// regular users are bounced back to the user app without seeing the panel.
function RequireAdmin() {
  const { auth } = useApp();
  if (!auth.isAuthenticated) return <Navigate to="/admin-login" replace />;
  if (auth.role !== 'admin') return <Navigate to="/" replace />;
  return <Outlet />;
}

export default function App() {
  const location = useLocation();
  const { auth } = useApp();

  // ===== Admin area: full-width desktop layout (no mobile frame) =====
  if (location.pathname.startsWith('/admin')) {
    return (
      <Routes>
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route element={<RequireAdmin />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="parkings" element={<AdminParkings />} />
            <Route path="sessions" element={<AdminSessions />} />
            <Route path="reservations" element={<AdminReservations />} />
            <Route path="violations" element={<AdminViolations />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Routes>
    );
  }

  // ===== Mobile user app inside a device frame =====
  const showNav = navRoutes.includes(location.pathname) && auth.isAuthenticated;
  return (
    <div className="app-shell">
      <div className="device">
        <StatusBar />
        <Toast />
        <div className="screen">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            <Route element={<RequireAuth />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/reserve" element={<ReservePage />} />
              <Route path="/reserve/:parkingId" element={<ReservePage />} />
              <Route path="/reservations" element={<ReservationsPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/payments" element={<PaymentsPage />} />
              <Route path="/activity" element={<ActivityPage />} />
              <Route path="/vehicles" element={<VehiclesPage />} />
              <Route path="/edit-profile" element={<EditProfilePage />} />
              <Route path="/support" element={<SupportPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/security" element={<SecurityPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}
