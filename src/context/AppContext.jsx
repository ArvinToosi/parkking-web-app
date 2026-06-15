import { createContext, useContext, useState, useCallback } from 'react';
import {
  user as initialUser,
  vehicles as initialVehicles,
  parkings as initialParkings,
  reservations as initialReservations,
} from '../data/mock';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(initialUser);
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [parkings, setParkings] = useState(initialParkings);
  const [reservations, setReservations] = useState(initialReservations);
  const [toast, setToast] = useState(null);

  // app-wide settings
  const [settings, setSettings] = useState({
    darkTheme: false,
    locationAccess: true,
    reminders: true,
    autoDetect: true,
    notif: {
      reservation: true,
      payment: true,
      discount: true,
      system: true,
    },
    defaultDuration: 2,
  });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2400);
  }, []);

  const toggleSetting = useCallback((key) => {
    setSettings((s) => ({ ...s, [key]: !s[key] }));
  }, []);

  const toggleNotif = useCallback((key) => {
    setSettings((s) => ({ ...s, notif: { ...s.notif, [key]: !s.notif[key] } }));
  }, []);

  const toggleFavorite = useCallback((parkingId) => {
    setParkings((list) =>
      list.map((p) => (p.id === parkingId ? { ...p, favorite: !p.favorite } : p))
    );
  }, []);

  const setDefaultVehicle = useCallback((vehicleId) => {
    setVehicles((list) =>
      list.map((v) => ({ ...v, isDefault: v.id === vehicleId }))
    );
  }, []);

  const addVehicle = useCallback((vehicle) => {
    setVehicles((list) => [
      ...list,
      { ...vehicle, id: 'v' + Date.now(), isDefault: list.length === 0 },
    ]);
  }, []);

  // Removes a vehicle. Refuses to remove the last one (returns false) and
  // re-assigns the default flag to the first remaining vehicle if needed.
  const removeVehicle = useCallback((vehicleId) => {
    let removed = false;
    setVehicles((list) => {
      if (list.length <= 1) return list; // keep at least one vehicle
      const filtered = list.filter((v) => v.id !== vehicleId);
      if (filtered.length && !filtered.some((v) => v.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      removed = filtered.length !== list.length;
      return filtered;
    });
    return removed;
  }, []);

  const addReservation = useCallback((res) => {
    const id = 'RZ-' + Math.floor(10000 + Math.random() * 89999);
    setReservations((list) => [{ ...res, id }, ...list]);
    return id;
  }, []);

  const cancelReservation = useCallback((id) => {
    setReservations((list) =>
      list.map((r) => (r.id === id ? { ...r, status: 'cancelled' } : r))
    );
  }, []);

  const value = {
    user,
    setUser,
    vehicles,
    parkings,
    reservations,
    settings,
    toast,
    showToast,
    toggleSetting,
    toggleNotif,
    toggleFavorite,
    setDefaultVehicle,
    addVehicle,
    removeVehicle,
    addReservation,
    cancelReservation,
    setSettings,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
