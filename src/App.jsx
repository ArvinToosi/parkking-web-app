import { Routes, Route, useLocation } from 'react-router-dom';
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

// Routes where the bottom navigation is visible
const navRoutes = ['/', '/reservations', '/profile', '/settings'];

export default function App() {
  const location = useLocation();
  const showNav = navRoutes.includes(location.pathname);

  return (
    <div className="app-shell">
      <div className="device">
        <StatusBar />
        <Toast />
        <div className="screen">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/reserve" element={<ReservePage />} />
            <Route path="/reserve/:parkingId" element={<ReservePage />} />
            <Route path="/reservations" element={<ReservationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/vehicles" element={<VehiclesPage />} />
            <Route path="/edit-profile" element={<EditProfilePage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/security" element={<SecurityPage />} />
          </Routes>
        </div>
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}
