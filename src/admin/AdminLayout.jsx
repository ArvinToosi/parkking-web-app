import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import Toast from '../components/Toast';
import './admin.css';

const NAV = [
  { to: '/admin', end: true, icon: 'chart', label: 'داشبورد' },
  { to: '/admin/parkings', icon: 'parking', label: 'مدیریت پارکینگ‌ها' },
  { to: '/admin/sessions', icon: 'car', label: 'ورود و خروج خودرو' },
  { to: '/admin/reservations', icon: 'calendar', label: 'رزروها' },
  { to: '/admin/violations', icon: 'alert', label: 'تخلفات', badgeKey: 'violations' },
  { to: '/admin/users', icon: 'users', label: 'کاربران' },
  { to: '/admin/reports', icon: 'receipt', label: 'گزارش‌های مالی' },
  { to: '/admin/settings', icon: 'settings', label: 'تنظیمات سیستم' },
];

const TITLES = {
  '/admin': 'داشبورد مدیریت',
  '/admin/parkings': 'مدیریت پارکینگ‌ها',
  '/admin/sessions': 'مدیریت ورود و خروج خودرو',
  '/admin/reservations': 'مدیریت رزروها',
  '/admin/violations': 'مدیریت تخلفات',
  '/admin/users': 'مدیریت کاربران',
  '/admin/reports': 'گزارش‌های مالی و آماری',
  '/admin/settings': 'تنظیمات سیستم',
};

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { auth, violations, logout } = useApp();
  const [open, setOpen] = useState(false);

  const openViolations = violations.filter((v) => v.status === 'open').length;
  const badges = { violations: openViolations };
  const title = TITLES[location.pathname] || 'پنل مدیریت';

  const doLogout = () => { logout(); navigate('/admin-login', { replace: true }); };

  return (
    <div className="admin">
      <Toast />
      <div className={`sidebar-backdrop ${open ? 'show' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`admin-sidebar ${open ? 'open' : ''}`}>
        <div className="as-brand">
          <div className="asb-logo"><Logo size={26} color="#fff" /></div>
          <div>
            <div className="asb-title">پارک کینگ</div>
            <div className="asb-sub">پنل مدیریت سیستم</div>
          </div>
        </div>

        <nav className="as-nav">
          <div className="as-nav-label">منوی اصلی</div>
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `as-link ${isActive ? 'active' : ''}`}
            >
              <Icon name={n.icon} size={20} />
              <span>{n.label}</span>
              {n.badgeKey && badges[n.badgeKey] > 0 && (
                <span className="asl-badge">{badges[n.badgeKey]}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="as-foot">
          <div className="as-user">
            <div className="asu-av"><Icon name="user" size={20} /></div>
            <div className="grow">
              <div className="asu-name">{auth.name || 'مدیر سیستم'}</div>
              <div className="asu-role">دسترسی کامل</div>
            </div>
          </div>
          <button className="as-link" onClick={doLogout} style={{ color: '#fda4af', marginTop: 4 }}>
            <Icon name="logout" size={20} /> خروج از پنل
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <button className="at-burger" onClick={() => setOpen(true)} aria-label="منو"><Icon name="list" size={22} /></button>
          <h1>{title}</h1>
          <div className="at-search">
            <Icon name="search" size={16} />
            <input placeholder="جستجو در سیستم..." />
          </div>
          <div className="at-actions">
            <button className="at-icon-btn" onClick={() => navigate('/admin/violations')} aria-label="اعلان‌ها">
              <Icon name="bell" size={20} />
              {openViolations > 0 && <span className="dotred" />}
            </button>
            <button className="at-icon-btn" onClick={() => navigate('/')} aria-label="نمای کاربر" title="مشاهده اپ کاربر">
              <Icon name="phone" size={19} />
            </button>
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
