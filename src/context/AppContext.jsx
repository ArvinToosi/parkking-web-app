import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import {
  user as initialUser,
  vehicles as initialVehicles,
  parkings as initialParkings,
  reservations as initialReservations,
  payments as initialTransactions,
  cards as initialCards,
  adminUsers as initialAdminUsers,
  violations as initialViolations,
  liveSessions as initialSessions,
  fa,
} from '../data/mock';

const AppContext = createContext(null);

const AUTH_KEY = 'parkking_auth';

// Spot label generator: rows A..H, numbers 1..40 (Persian digits in the label)
const SPOT_ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
function nextFreeSpot(parkingId, reservations) {
  const taken = new Set(
    reservations
      .filter((r) => r.parkingId === parkingId && ['active', 'upcoming'].includes(r.status))
      .map((r) => r.spot)
  );
  for (const row of SPOT_ROWS) {
    for (let n = 1; n <= 40; n++) {
      const label = `${row}-${fa(n)}`;
      if (!taken.has(label)) return label;
    }
  }
  return null;
}

let SEQ = 1000;
const genId = (prefix) => `${prefix}-${++SEQ}-${Math.floor(Math.random() * 9000 + 1000)}`;

export function AppProvider({ children }) {
  // -------- auth --------
  const [auth, setAuth] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      return saved ? JSON.parse(saved) : { isAuthenticated: false };
    } catch {
      return { isAuthenticated: false };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    } catch {}
  }, [auth]);

  // -------- domain state --------
  const [user, setUser] = useState(initialUser);
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [parkings, setParkings] = useState(initialParkings);
  const [reservations, setReservations] = useState(initialReservations);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [cards, setCards] = useState(initialCards);
  const [toast, setToast] = useState(null);

  // -------- admin domain state --------
  const [adminUsers, setAdminUsers] = useState(initialAdminUsers);
  const [violations, setViolations] = useState(initialViolations);
  const [sessions, setSessions] = useState(initialSessions);

  const [settings, setSettings] = useState({
    darkTheme: false,
    locationAccess: true,
    reminders: true,
    autoDetect: true,
    notif: { reservation: true, payment: true, discount: true, system: true },
    defaultDuration: 2,
  });

  // -------- derived: outstanding debt --------
  const debt = useMemo(
    () =>
      transactions
        .filter((t) => t.type === 'debt' && t.status === 'unpaid')
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  // ============ toast ============
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2400);
  }, []);

  // ============ auth actions ============
  const login = useCallback((identity, role = 'user') => {
    setAuth({
      isAuthenticated: true,
      role,
      name: identity?.name || (role === 'admin' ? 'مدیر سیستم' : initialUser.fullName),
      email: identity?.email || initialUser.email,
      phone: identity?.phone || initialUser.phone,
    });
  }, []);

  const signup = useCallback((data) => {
    setUser((u) => ({
      ...u,
      fullName: data.name || u.fullName,
      firstName: data.name?.split(' ')[0] || u.firstName,
      email: data.email || u.email,
      phone: data.phone || u.phone,
    }));
    setAuth({
      isAuthenticated: true,
      role: 'user',
      name: data.name || initialUser.fullName,
      email: data.email,
      phone: data.phone,
    });
  }, []);

  const logout = useCallback(() => {
    setAuth({ isAuthenticated: false });
  }, []);

  // ============ settings ============
  const toggleSetting = useCallback((key) => {
    setSettings((s) => ({ ...s, [key]: !s[key] }));
  }, []);
  const toggleNotif = useCallback((key) => {
    setSettings((s) => ({ ...s, notif: { ...s.notif, [key]: !s.notif[key] } }));
  }, []);

  // ============ parkings / favorites ============
  const toggleFavorite = useCallback((parkingId) => {
    setParkings((list) => list.map((p) => (p.id === parkingId ? { ...p, favorite: !p.favorite } : p)));
  }, []);

  // ============ vehicles ============
  const setDefaultVehicle = useCallback((vehicleId) => {
    setVehicles((list) => list.map((v) => ({ ...v, isDefault: v.id === vehicleId })));
  }, []);
  const addVehicle = useCallback((vehicle) => {
    setVehicles((list) => [
      ...list,
      { ...vehicle, id: 'v' + Date.now(), isDefault: list.length === 0 },
    ]);
  }, []);
  const removeVehicle = useCallback((vehicleId) => {
    setVehicles((list) => {
      if (list.length <= 1) return list;
      const filtered = list.filter((v) => v.id !== vehicleId);
      if (filtered.length && !filtered.some((v) => v.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      return filtered;
    });
  }, []);

  // ============ cards ============
  const addCard = useCallback((card) => {
    setCards((list) => [
      ...list,
      { ...card, id: 'c' + Date.now(), isDefault: list.length === 0 },
    ]);
  }, []);
  const removeCard = useCallback((cardId) => {
    setCards((list) => list.filter((c) => c.id !== cardId));
  }, []);

  // ============ reservations ============
  // Creates a reservation, atomically allocating a unique spot and decrementing
  // capacity. Adds a transaction: a paid payment if `paid`, otherwise an unpaid
  // debt that shows up in the debts section. Returns { id, spot, code } or null.
  const createReservation = useCallback((payload, { paid = false } = {}) => {
    const parking = parkings.find((p) => p.id === payload.parkingId);
    if (!parking || parking.freeSpots <= 0) {
      showToast('ظرفیت این پارکینگ تکمیل است', 'danger');
      return null;
    }
    const spot = nextFreeSpot(parking.id, reservations);
    if (!spot) {
      showToast('جای خالی برای تخصیص موجود نیست', 'danger');
      return null;
    }
    const id = genId('RZ');
    const reservation = { ...payload, id, spot, paid };

    setReservations((list) => [reservation, ...list]);
    setParkings((list) =>
      list.map((p) => (p.id === parking.id ? { ...p, freeSpots: p.freeSpots - 1 } : p))
    );
    setTransactions((list) => [
      {
        id: genId('TX'),
        type: paid ? 'payment' : 'debt',
        title: paid ? `پرداخت رزرو ${payload.typeLabel}` : `بدهی رزرو ${payload.typeLabel}`,
        sub: payload.parkingName,
        amount: payload.amount,
        status: paid ? 'paid' : 'unpaid',
        date: 'امروز',
        reservationId: id,
      },
      ...list,
    ]);
    return { id, spot, code: payload.code };
  }, [parkings, reservations, showToast]);

  // Extends an active reservation; adds the extra cost as a new unpaid debt.
  const extendReservation = useCallback((id, hours, extraCost) => {
    let target = null;
    setReservations((list) =>
      list.map((r) => {
        if (r.id !== id) return r;
        target = r;
        return { ...r, durationHours: (r.durationHours || 0) + hours, amount: r.amount + extraCost };
      })
    );
    setTransactions((list) => [
      {
        id: genId('TX'),
        type: 'debt',
        title: `بدهی تمدید رزرو`,
        sub: target?.parkingName || '',
        amount: extraCost,
        status: 'unpaid',
        date: 'امروز',
        reservationId: id,
      },
      ...list,
    ]);
  }, []);

  // Cancels a reservation: frees its spot, restores capacity, and clears any
  // unpaid debt tied to it (paid amounts are marked as refunded).
  const cancelReservation = useCallback((id) => {
    setReservations((prev) => {
      const target = prev.find((r) => r.id === id);
      if (target && ['active', 'upcoming'].includes(target.status)) {
        setParkings((list) =>
          list.map((p) => (p.id === target.parkingId ? { ...p, freeSpots: p.freeSpots + 1 } : p))
        );
      }
      return prev.map((r) => (r.id === id ? { ...r, status: 'cancelled' } : r));
    });
    setTransactions((list) =>
      list
        .filter((t) => !(t.reservationId === id && t.type === 'debt' && t.status === 'unpaid'))
        .map((t) =>
          t.reservationId === id && t.status === 'paid'
            ? { ...t, type: 'refund', title: 'استرداد وجه (لغو رزرو)', status: 'refunded' }
            : t
        )
    );
  }, []);

  // ============ payments ============
  const payAllDebts = useCallback(() => {
    setTransactions((list) =>
      list.map((t) =>
        t.type === 'debt' && t.status === 'unpaid'
          ? { ...t, status: 'paid', title: t.title.replace('بدهی', 'پرداخت') }
          : t
      )
    );
    setReservations((list) => list.map((r) => ({ ...r, paid: true })));
  }, []);

  const payReservation = useCallback((reservationId) => {
    setTransactions((list) =>
      list.map((t) =>
        t.reservationId === reservationId && t.type === 'debt' && t.status === 'unpaid'
          ? { ...t, status: 'paid', title: t.title.replace('بدهی', 'پرداخت') }
          : t
      )
    );
    setReservations((list) =>
      list.map((r) => (r.id === reservationId ? { ...r, paid: true } : r))
    );
  }, []);

  // ============ admin actions ============
  const resolveViolation = useCallback((id) => {
    setViolations((list) => list.map((v) => (v.id === id ? { ...v, status: 'resolved' } : v)));
  }, []);
  const addViolation = useCallback((v) => {
    setViolations((list) => [{ ...v, id: genId('VI'), status: 'open' }, ...list]);
  }, []);

  // Register a vehicle exit: remove the live session and free a parking spot.
  const endSession = useCallback((id) => {
    setSessions((prev) => {
      const target = prev.find((s) => s.id === id);
      if (target) {
        setParkings((list) =>
          list.map((p) => (p.name === target.parkingName ? { ...p, freeSpots: Math.min(p.totalCapacity, p.freeSpots + 1) } : p))
        );
      }
      return prev.filter((s) => s.id !== id);
    });
  }, []);

  const toggleUserStatus = useCallback((id) => {
    setAdminUsers((list) =>
      list.map((u) => (u.id === id ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' } : u))
    );
  }, []);

  const updateParkingCapacity = useCallback((id, totalCapacity, freeSpots) => {
    setParkings((list) =>
      list.map((p) => (p.id === id ? { ...p, totalCapacity, freeSpots: Math.min(freeSpots, totalCapacity) } : p))
    );
  }, []);

  const value = {
    auth, login, signup, logout,
    user, setUser,
    vehicles, parkings, reservations, transactions, cards, settings,
    debt,
    toast, showToast,
    toggleSetting, toggleNotif, setSettings,
    toggleFavorite,
    setDefaultVehicle, addVehicle, removeVehicle,
    addCard, removeCard,
    createReservation, extendReservation, cancelReservation,
    payAllDebts, payReservation,
    // admin
    adminUsers, violations, sessions,
    resolveViolation, addViolation, endSession, toggleUserStatus, updateParkingCapacity,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
