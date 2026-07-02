import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import './Auth.css';

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup, showToast } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      showToast('نام و شماره موبایل الزامی است', 'danger');
      return;
    }
    if (form.password.length < 4) {
      showToast('رمز عبور باید حداقل ۴ کاراکتر باشد', 'danger');
      return;
    }
    if (form.password !== form.confirm) {
      showToast('رمز عبور و تکرار آن یکسان نیست', 'danger');
      return;
    }
    signup(form);
    showToast('حساب کاربری ساخته شد ✓');
    navigate('/', { replace: true });
  };

  return (
    <div className="auth fade-in">
      <div className="auth-hero" style={{ paddingTop: 14, paddingBottom: 10 }}>
        <div className="auth-logo"><Logo size={46} color="#fff" /></div>
        <h1 className="auth-title">ساخت حساب کاربری</h1>
        <div className="auth-sub">به پارک کینگ بپیوندید</div>
      </div>

      <form className="auth-card" onSubmit={submit}>
        <div className="auth-tabs">
          <button type="button" className="auth-tab" onClick={() => navigate('/login')}>ورود</button>
          <button type="button" className="auth-tab active">ثبت‌نام</button>
        </div>

        <div className="field">
          <label>نام و نام خانوادگی</label>
          <div className="auth-input-wrap">
            <span className="ai-icon"><Icon name="user" size={18} /></span>
            <input className="input" placeholder="مثلاً محمد رضا احمدی" value={form.name} onChange={set('name')} />
          </div>
        </div>

        <div className="field">
          <label>شماره موبایل</label>
          <div className="auth-input-wrap">
            <span className="ai-icon"><Icon name="phone" size={18} /></span>
            <input className="input ltr" style={{ textAlign: 'right' }} placeholder="09xxxxxxxxx" value={form.phone} onChange={set('phone')} />
          </div>
        </div>

        <div className="field">
          <label>ایمیل (اختیاری)</label>
          <div className="auth-input-wrap">
            <span className="ai-icon"><Icon name="mail" size={18} /></span>
            <input className="input ltr" style={{ textAlign: 'right' }} placeholder="example@email.com" value={form.email} onChange={set('email')} />
          </div>
        </div>

        <div className="field">
          <label>رمز عبور</label>
          <div className="auth-input-wrap">
            <span className="ai-icon"><Icon name="lock" size={18} /></span>
            <input className="input" type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={set('password')} />
            <button type="button" className="ai-toggle" onClick={() => setShowPass((s) => !s)} aria-label="نمایش رمز">
              <Icon name={showPass ? 'eyeOff' : 'eye'} size={18} />
            </button>
          </div>
        </div>

        <div className="field">
          <label>تکرار رمز عبور</label>
          <div className="auth-input-wrap">
            <span className="ai-icon"><Icon name="lock" size={18} /></span>
            <input className="input" type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.confirm} onChange={set('confirm')} />
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          <Icon name="checkCircle" size={18} /> ثبت‌نام
        </button>

        <div className="auth-foot">
          قبلاً ثبت‌نام کرده‌اید؟ <button type="button" onClick={() => navigate('/login')}>وارد شوید</button>
        </div>
      </form>
    </div>
  );
}
