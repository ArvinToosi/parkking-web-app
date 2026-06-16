import { useApp } from '../context/AppContext';
import { fa } from '../data/mock';
import Icon from '../components/Icon';
import Switch from '../components/Switch';

export default function AdminSettings() {
  const { settings, toggleSetting, toggleNotif, showToast } = useApp();

  return (
    <>
      <h2>تنظیمات سیستم</h2>
      <div className="ac-sub">پیکربندی کلی سامانه مدیریت پارکینگ</div>

      <div className="admin-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="admin-card">
          <div className="admin-card-head"><h3><Icon name="parking" size={16} className="text-primary" /> تنظیمات عملیاتی</h3></div>
          <div className="setting-row"><span className="grow text-right">تشخیص خودکار پلاک (AI)</span><Switch on={settings.autoDetect} onChange={() => toggleSetting('autoDetect')} /></div>
          <div className="divider" />
          <div className="setting-row"><span className="grow text-right">تخصیص هوشمند جایگاه</span><Switch on={settings.reminders} onChange={() => toggleSetting('reminders')} /></div>
          <div className="divider" />
          <div className="setting-row"><span className="grow text-right">ثبت خودکار ورود/خروج</span><Switch on={settings.locationAccess} onChange={() => toggleSetting('locationAccess')} /></div>
        </div>

        <div className="admin-card">
          <div className="admin-card-head"><h3><Icon name="bell" size={16} className="text-primary" /> اعلان‌های مدیریتی</h3></div>
          <div className="setting-row"><span className="grow text-right">هشدار تخلفات</span><Switch on={settings.notif.system} onChange={() => toggleNotif('system')} /></div>
          <div className="divider" />
          <div className="setting-row"><span className="grow text-right">هشدار ظرفیت تکمیل</span><Switch on={settings.notif.reservation} onChange={() => toggleNotif('reservation')} /></div>
          <div className="divider" />
          <div className="setting-row"><span className="grow text-right">گزارش روزانه ایمیل</span><Switch on={settings.notif.payment} onChange={() => toggleNotif('payment')} /></div>
        </div>

        <div className="admin-card">
          <div className="admin-card-head"><h3><Icon name="shield" size={16} className="text-primary" /> امنیت و دسترسی</h3></div>
          <button className="setting-row" style={{ width: '100%' }} onClick={() => showToast('مدیریت نقش‌ها و دسترسی‌ها (RBAC)', 'info')}>
            <Icon name="users" size={18} className="text-primary" /><span className="grow text-right">مدیریت نقش‌ها و دسترسی‌ها</span><Icon name="chevronLeft" size={18} className="lr-chev" />
          </button>
          <button className="setting-row" style={{ width: '100%' }} onClick={() => showToast('گزارش لاگ رویدادهای سیستم', 'info')}>
            <Icon name="list" size={18} className="text-primary" /><span className="grow text-right">لاگ رویدادهای سیستم</span><Icon name="chevronLeft" size={18} className="lr-chev" />
          </button>
          <button className="setting-row" style={{ width: '100%' }} onClick={() => showToast('پشتیبان‌گیری از پایگاه داده آغاز شد', 'success')}>
            <Icon name="refresh" size={18} className="text-primary" /><span className="grow text-right">پشتیبان‌گیری از داده‌ها</span><Icon name="chevronLeft" size={18} className="lr-chev" />
          </button>
        </div>

        <div className="admin-card">
          <div className="admin-card-head"><h3><Icon name="tag" size={16} className="text-primary" /> تعرفه و قیمت‌گذاری</h3></div>
          <div className="setting-row"><span className="grow text-right">تخفیف پویا در ساعات اوج</span><Switch on={settings.darkTheme} onChange={() => toggleSetting('darkTheme')} /></div>
          <div className="divider" />
          <button className="setting-row" style={{ width: '100%' }} onClick={() => showToast('تنظیم تعرفه پایه پارکینگ‌ها', 'info')}>
            <span className="grow text-right">تعرفه پایه ساعتی</span><span className="sr-val">{fa('۴۰٬۰۰۰')} ت</span><Icon name="chevronLeft" size={18} className="lr-chev" />
          </button>
          <button className="setting-row" style={{ width: '100%' }} onClick={() => showToast('تنظیم کارمزد خدمات', 'info')}>
            <span className="grow text-right">کارمزد خدمات</span><span className="sr-val">{fa('۵٬۰۰۰')} ت</span><Icon name="chevronLeft" size={18} className="lr-chev" />
          </button>
        </div>
      </div>
    </>
  );
}
