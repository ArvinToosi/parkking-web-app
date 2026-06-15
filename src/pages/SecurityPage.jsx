import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import AppBar from '../components/AppBar';
import Icon from '../components/Icon';
import Switch from '../components/Switch';

export default function SecurityPage() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [opts, setOpts] = useState({ twoFactor: false, biometric: true, loginAlerts: true });

  const changePass = () => {
    if (!form.current || !form.next || !form.confirm) return showToast('همه فیلدها را پر کنید', 'danger');
    if (form.next !== form.confirm) return showToast('رمز جدید و تکرار آن یکسان نیست', 'danger');
    if (form.next.length < 6) return showToast('رمز باید حداقل ۶ کاراکتر باشد', 'danger');
    showToast('رمز عبور با موفقیت تغییر کرد ✓');
    setForm({ current: '', next: '', confirm: '' });
  };

  return (
    <div className="screen-pad fade-in">
      <AppBar title="امنیت و رمز عبور" />

      <div className="section-title"><Icon name="lock" size={18} className="st-icon" /> تغییر رمز عبور</div>
      <div className="card card-pad">
        <div className="field">
          <label>رمز عبور فعلی</label>
          <input className="input" type="password" placeholder="••••••••" value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} />
        </div>
        <div className="field">
          <label>رمز عبور جدید</label>
          <input className="input" type="password" placeholder="••••••••" value={form.next} onChange={(e) => setForm({ ...form, next: e.target.value })} />
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>تکرار رمز عبور جدید</label>
          <input className="input" type="password" placeholder="••••••••" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
        </div>
        <button className="btn btn-primary mt-16" onClick={changePass}>تغییر رمز عبور</button>
      </div>

      <div className="section-title"><Icon name="shield" size={18} className="st-icon" /> امنیت حساب</div>
      <div className="card card-pad">
        <div className="setting-row" style={{ paddingTop: 4 }}>
          <Icon name="lock" size={18} className="sr-ic" />
          <span className="grow text-right">ورود دو مرحله‌ای</span>
          <Switch on={opts.twoFactor} onChange={() => { setOpts({ ...opts, twoFactor: !opts.twoFactor }); showToast('تنظیمات ذخیره شد'); }} />
        </div>
        <div className="setting-row">
          <Icon name="user" size={18} className="sr-ic" />
          <span className="grow text-right">ورود با اثر انگشت / چهره</span>
          <Switch on={opts.biometric} onChange={() => setOpts({ ...opts, biometric: !opts.biometric })} />
        </div>
        <div className="setting-row" style={{ paddingBottom: 4 }}>
          <Icon name="bell" size={18} className="sr-ic" />
          <span className="grow text-right">هشدار ورود جدید</span>
          <Switch on={opts.loginAlerts} onChange={() => setOpts({ ...opts, loginAlerts: !opts.loginAlerts })} />
        </div>
      </div>

      <div className="section-title"><Icon name="doc" size={18} className="st-icon" /> داده‌ها و دسترسی‌ها</div>
      <div className="card card-pad">
        <button className="list-row" onClick={() => showToast('خروجی داده‌ها آماده شد', 'info')}>
          <span className="lr-icon"><Icon name="doc" size={20} /></span>
          <div className="lr-body"><div className="lr-title">دریافت خروجی داده‌های من</div><div className="lr-sub">دانلود اطلاعات حساب</div></div>
          <Icon name="chevronLeft" size={18} className="lr-chev" />
        </button>
        <button className="list-row" onClick={() => showToast('برای حذف حساب با پشتیبانی تماس بگیرید', 'danger')}>
          <span className="lr-icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}><Icon name="trash" size={20} /></span>
          <div className="lr-body"><div className="lr-title text-danger">حذف حساب کاربری</div><div className="lr-sub">حذف دائمی حساب و داده‌ها</div></div>
          <Icon name="chevronLeft" size={18} className="lr-chev" />
        </button>
      </div>
    </div>
  );
}
