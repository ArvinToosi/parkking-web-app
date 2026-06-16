import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa } from '../data/mock';
import Icon from '../components/Icon';
import Switch from '../components/Switch';
import Plate from '../components/Plate';
import Modal from '../components/Modal';
import './SettingsPage.css';

function Panel({ icon, title, children }) {
  return (
    <div className="card setting-panel">
      <div className="sp-head">
        <Icon name={icon} size={18} className="text-primary" />
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}

function SettingLink({ icon, label, value, onClick }) {
  return (
    <button className="setting-row" onClick={onClick}>
      <Icon name={icon} size={18} className="sr-ic" />
      <span className="grow text-right">{label}</span>
      {value && <span className="sr-val">{value}</span>}
      <Icon name="chevronLeft" size={18} className="lr-chev" />
    </button>
  );
}

function SettingToggle({ icon, label, on, onChange }) {
  return (
    <div className="setting-row">
      {icon && <Icon name={icon} size={18} className="sr-ic" />}
      <span className="grow text-right">{label}</span>
      <Switch on={on} onChange={onChange} />
    </div>
  );
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, vehicles, settings, toggleSetting, toggleNotif, setDefaultVehicle, removeVehicle, logout, showToast } = useApp();
  const [logoutOpen, setLogoutOpen] = useState(false);

  const doLogout = () => {
    setLogoutOpen(false);
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="screen-pad fade-in">
      <div className="appbar">
        <button className="appbar-btn" onClick={() => navigate('/profile')} aria-label="بازگشت">
          <Icon name="chevronRight" size={24} />
        </button>
        <h1>تنظیمات</h1>
        <div className="appbar-spacer" />
      </div>

      {/* profile mini card */}
      <div className="card settings-profile">
        <div className="sp-avatar">
          <Icon name="user" size={36} className="sp-avatar-ic" />
          <button className="sp-cam" onClick={() => showToast('تغییر تصویر', 'info')}><Icon name="cameraFill" size={14} /></button>
        </div>
        <div className="grow text-right">
          <div className="fw-800" style={{ fontSize: 16 }}>{user.fullName}</div>
          <div className="text-muted text-sm row gap-6" style={{ justifyContent: 'flex-start', marginTop: 4 }}>
            <Icon name="phone" size={13} /> <span className="ltr">{user.phone}</span>
          </div>
          <div className="text-muted text-sm row gap-6" style={{ justifyContent: 'flex-start', marginTop: 2 }}>
            <Icon name="mail" size={13} /> {user.email}
          </div>
        </div>
        <button className="ph-edit" style={{ marginTop: 0 }} onClick={() => navigate('/edit-profile')}>
          <Icon name="edit" size={14} /> ویرایش
        </button>
      </div>

      {/* vehicle management */}
      <Panel icon="car" title="مدیریت خودروها">
        {vehicles.map((v) => (
          <div className="veh-manage-row" key={v.id}>
            <button
              className={`veh-star ${v.isDefault ? 'on' : ''}`}
              onClick={() => { setDefaultVehicle(v.id); showToast('خودروی پیش‌فرض تغییر کرد'); }}
              aria-label="پیش‌فرض"
            >
              <Icon name={v.isDefault ? 'starFill' : 'star'} size={20} />
            </button>
            <span className="vm-title">{v.title}</span>
            <Plate plate={v.plate} size="sm" />
            <button className="vm-act" onClick={() => navigate('/vehicles')}><Icon name="edit" size={17} /></button>
            <button className="vm-act danger" onClick={() => {
              if (vehicles.length === 1) { showToast('حداقل یک خودرو باید ثبت باشد', 'danger'); return; }
              removeVehicle(v.id); showToast('خودرو حذف شد', 'danger');
            }}>
              <Icon name="trash" size={17} />
            </button>
          </div>
        ))}
        <button className="add-vehicle-btn" onClick={() => navigate('/vehicles')}>
          <Icon name="plus" size={16} strokeWidth={2.2} /> افزودن خودروی جدید
        </button>
      </Panel>

      <div className="settings-cols">
        <Panel icon="user" title="حساب کاربری">
          <SettingLink icon="user" label="اطلاعات شخصی" onClick={() => navigate('/edit-profile')} />
          <SettingLink icon="lock" label="تغییر رمز عبور" onClick={() => navigate('/security')} />
          <SettingLink icon="creditCard" label="روش‌های پرداخت" onClick={() => navigate('/payments')} />
          <SettingLink icon="link" label="حساب‌های متصل" onClick={() => showToast('حساب‌های متصل', 'info')} />
        </Panel>

        <Panel icon="settings" title="تنظیمات برنامه">
          <SettingToggle icon="moon" label="تم تاریک" on={settings.darkTheme} onChange={() => { toggleSetting('darkTheme'); showToast('این قابلیت به‌زودی فعال می‌شود', 'info'); }} />
          <SettingLink icon="globe" label="زبان برنامه" value="فارسی" onClick={() => showToast('زبان برنامه', 'info')} />
          <SettingToggle icon="pin" label="دسترسی به موقعیت مکانی" on={settings.locationAccess} onChange={() => toggleSetting('locationAccess')} />
          <SettingLink icon="map" label="تنظیمات نقشه" onClick={() => showToast('تنظیمات نقشه', 'info')} />
        </Panel>
      </div>

      {/* notifications */}
      <Panel icon="bell" title="اعلان‌ها">
        <SettingToggle label="اعلان‌های رزرو" on={settings.notif.reservation} onChange={() => toggleNotif('reservation')} />
        <SettingToggle label="اعلان‌های پرداخت" on={settings.notif.payment} onChange={() => toggleNotif('payment')} />
        <SettingToggle label="اعلان‌های تخفیف‌ها" on={settings.notif.discount} onChange={() => toggleNotif('discount')} />
        <SettingToggle label="اعلان‌های سیستم" on={settings.notif.system} onChange={() => toggleNotif('system')} />
      </Panel>

      <div className="settings-cols">
        <Panel icon="parking" title="تنظیمات پارکینگ">
          <SettingToggle label="تشخیص خودکار پارکینگ" on={settings.autoDetect} onChange={() => toggleSetting('autoDetect')} />
          <SettingLink label="مدت زمان پیش‌فرض رزرو" value={`${fa(settings.defaultDuration)} ساعت`} onClick={() => showToast('مدت پیش‌فرض رزرو', 'info')} />
          <SettingLink label="پارکینگ‌های مورد علاقه" onClick={() => navigate('/favorites')} />
          <SettingToggle label="یادآوری رزرو" on={settings.reminders} onChange={() => toggleSetting('reminders')} />
        </Panel>

        <Panel icon="headset" title="پشتیبانی و راهنما">
          <SettingLink label="پشتیبانی آنلاین" onClick={() => navigate('/support')} />
          <SettingLink label="سوالات متداول" onClick={() => navigate('/support')} />
          <SettingLink label="تماس با پشتیبانی" onClick={() => navigate('/support')} />
          <SettingLink label="گزارش مشکل" onClick={() => navigate('/support')} />
        </Panel>
      </div>

      {/* security */}
      <Panel icon="shield" title="امنیت و حریم خصوصی">
        <SettingLink label="سیاست حفظ حریم خصوصی" onClick={() => showToast('سیاست حریم خصوصی', 'info')} />
        <SettingLink label="شرایط و قوانین" onClick={() => showToast('شرایط و قوانین', 'info')} />
        <SettingLink label="مدیریت داده‌ها و دسترسی‌ها" onClick={() => navigate('/security')} />
      </Panel>

      <button className="btn btn-danger-outline mt-12" onClick={() => setLogoutOpen(true)}>
        <Icon name="logout" size={18} /> خروج از حساب کاربری
      </button>
      <div className="app-version">
        نسخه برنامه {fa('1.0.0')}<br />
        © {fa(2024)} Parking Management System
      </div>

      <Modal open={logoutOpen} onClose={() => setLogoutOpen(false)}>
        <div style={{ textAlign: 'center' }}>
          <div className="em-ic" style={{ background: 'var(--danger-soft)', color: 'var(--danger)', margin: '4px auto 14px' }}>
            <Icon name="logout" size={30} />
          </div>
          <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>خروج از حساب کاربری</h3>
          <p className="text-muted text-sm" style={{ marginTop: 0 }}>
            آیا مطمئن هستید که می‌خواهید از حساب خود خارج شوید؟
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
