import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa } from '../data/mock';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import './ProfilePage.css';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, vehicles, reservations, debt, logout, showToast } = useApp();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const activeCount = reservations.filter((r) => ['active', 'upcoming'].includes(r.status)).length;
  const totalCount = reservations.length;

  const doLogout = () => {
    setLogoutOpen(false);
    logout();
    navigate('/login', { replace: true });
  };

  const stats = [
    { icon: 'car', label: 'خودروهای ثبت‌شده', value: fa(vehicles.length), to: '/vehicles' },
    { icon: 'wallet', label: 'بدهی معوق', value: fa(debt.toLocaleString('en-US')), unit: 'تومان', to: '/payments' },
    { icon: 'calendar', label: 'کل رزروها', value: fa(totalCount), to: '/reservations' },
    { icon: 'clock', label: 'رزروهای فعال', value: fa(activeCount), to: '/reservations' },
  ];

  const menu = [
    { icon: 'calendar', title: 'رزروهای فعال', sub: 'مشاهده رزروهای فعال و جزئیات آن‌ها', to: '/reservations', badge: activeCount },
    { icon: 'clockPlus', title: 'تمدید رزرو', sub: 'تمدید زمان پارک برای رزروهای فعال', to: '/reservations' },
    { icon: 'list', title: 'تاریخچه رزروها', sub: 'مشاهده سوابق رزروهای قبلی', to: '/reservations' },
    { icon: 'chart', title: 'تاریخچه فعالیت‌ها', sub: 'مشاهده فعالیت‌های اخیر حساب کاربری', to: '/activity' },
    { icon: 'wallet', title: 'پرداخت‌ها و بدهی‌ها', sub: 'مشاهده پرداخت‌ها، بدهی‌ها و دریافت رسید', to: '/payments' },
    { icon: 'user', title: 'اطلاعات حساب کاربری', sub: 'مشاهده و ویرایش اطلاعات شخصی و خودروها', to: '/edit-profile' },
    { icon: 'lock', title: 'تغییر رمز عبور', sub: 'مدیریت و تغییر رمز عبور حساب کاربری', to: '/security' },
  ];

  const quick = [
    { icon: 'headset', title: 'پشتیبانی مشتریان', sub: 'تماس با ما', to: '/support' },
    { icon: 'star', title: 'پارکینگ‌های محبوب', sub: 'مشاهده لیست', to: '/favorites' },
    { icon: 'car', title: 'خودروهای ثبت‌شده', sub: 'مدیریت خودروها', to: '/vehicles' },
  ];

  return (
    <div className="screen-pad fade-in">
      <div className="appbar">
        <div className="appbar-spacer" />
        <h1>پروفایل کاربر</h1>
        <button className="appbar-btn" onClick={() => navigate('/settings')} aria-label="تنظیمات">
          <Icon name="settings" size={22} />
        </button>
      </div>

      {/* profile header */}
      <div className="profile-head">
        <div className="ph-info">
          <div className="ph-name">{user.fullName}</div>
          <div className="ph-line"><span className="ltr">{user.phone}</span> <Icon name="phone" size={15} /></div>
          <div className="ph-line">{user.email} <Icon name="mail" size={15} /></div>
          <button className="ph-edit" onClick={() => navigate('/edit-profile')}>
            <Icon name="edit" size={15} /> ویرایش پروفایل
          </button>
        </div>
        <div className="ph-avatar">
          <Icon name="user" size={48} className="ph-avatar-ic" />
          <button className="ph-cam" onClick={() => showToast('تغییر تصویر پروفایل', 'info')}>
            <Icon name="cameraFill" size={16} />
          </button>
        </div>
      </div>

      {/* stat cards */}
      <div className="stat-grid">
        {stats.map((s) => (
          <button className="stat-card" key={s.label} onClick={() => navigate(s.to)}>
            <div className="sc-ic"><Icon name={s.icon} size={22} /></div>
            <div className="sc-label">{s.label}</div>
            <div className="sc-value">{s.value}{s.unit && <span className="sc-unit"> {s.unit}</span>}</div>
          </button>
        ))}
      </div>

      {/* menu */}
      <div className="card card-pad mt-16">
        {menu.map((m) => (
          <button className="list-row" key={m.title} onClick={() => navigate(m.to)}>
            <span className="lr-icon"><Icon name={m.icon} size={22} /></span>
            <div className="lr-body">
              <div className="lr-title">{m.title}</div>
              <div className="lr-sub">{m.sub}</div>
            </div>
            {m.badge ? <span className="badge badge-primary" style={{ borderRadius: '50%', minWidth: 22, justifyContent: 'center', height: 22 }}>{fa(m.badge)}</span> : null}
            <Icon name="chevronLeft" size={20} className="lr-chev" />
          </button>
        ))}
      </div>

      {/* quick access */}
      <div className="section-title">دسترسی سریع</div>
      <div className="quick-grid">
        {quick.map((q) => (
          <button className="quick-card" key={q.title} onClick={() => navigate(q.to)}>
            <Icon name={q.icon} size={24} className="text-primary" />
            <div className="qc-title">{q.title}</div>
            <div className="qc-sub">{q.sub}</div>
          </button>
        ))}
      </div>

      {/* logout */}
      <button className="btn btn-danger-outline mt-16" onClick={() => setLogoutOpen(true)}>
        <Icon name="logout" size={18} /> خروج از حساب کاربری
      </button>
      <div className="app-version">نسخه برنامه {fa('1.0.0')}</div>

      {/* logout confirm */}
      <Modal open={logoutOpen} onClose={() => setLogoutOpen(false)}>
        <div style={{ textAlign: 'center' }}>
          <div className="em-ic" style={{ background: 'var(--danger-soft)', color: 'var(--danger)', margin: '4px auto 14px' }}>
            <Icon name="logout" size={30} />
          </div>
          <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>خروج از حساب کاربری</h3>
          <p className="text-muted text-sm" style={{ marginTop: 0 }}>
            آیا مطمئن هستید که می‌خواهید از حساب کاربری خود خارج شوید؟
          </p>
        </div>
        <button className="btn btn-primary" style={{ background: 'var(--danger)', boxShadow: 'none' }} onClick={doLogout}>
          بله، خارج شو
        </button>
        <button className="btn btn-ghost mt-8" onClick={() => setLogoutOpen(false)}>انصراف</button>
      </Modal>
    </div>
  );
}
