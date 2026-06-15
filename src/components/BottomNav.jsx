import { NavLink } from 'react-router-dom';
import Icon from './Icon';

const items = [
  { to: '/', label: 'خانه', icon: 'home', end: true },
  { to: '/reservations', label: 'رزروها', icon: 'calendar' },
  { to: '/profile', label: 'پروفایل', icon: 'user' },
  { to: '/settings', label: 'تنظیمات', icon: 'settings' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {items.map((it) => (
        <NavLink
          key={it.to}
          to={it.to}
          end={it.end}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name={it.icon} size={24} strokeWidth={1.8} />
          <span>{it.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
