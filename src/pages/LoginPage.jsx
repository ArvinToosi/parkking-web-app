import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import './Auth.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, showToast } = useApp();
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState('user');

  const submit = (e) => {
    e.preventDefault();
    if (!identity.trim() || password.length < 4) {
      showToast('ایمیل/موبایل و رمز عبور (حداقل ۴ کاراکتر) را وارد کنید', 'danger');
      return;
    }
    const isEmail = identity.includes('@');
    login({ email: isEmail ? identity : undefined, phone: isEmail ? undefined : identity }, role);
    showToast(role === 'admin' ? 'ورود به پنل مدیریت ✓' : 'خوش آمدید ✓');
    navigate(role === 'admin' ? '/admin' : '/', { replace: true });
  };

  return (
    <div className="auth fade-in">
      <div className="auth-hero">
        <div className="auth-logo">P</div>
        <h1 className="auth-title">پارک کینگ</h1>
        <div className="auth-sub">برای ادامه وارد حساب کاربری خود شوید</div>
      </div>

      <form className="auth-card" onSubmit={submit}>
        <div className="auth-tabs">
          <button type="button" className="auth-tab active">ورود</button>
          <button type="button" className="auth-tab" onClick={() => navigate('/signup')}>ثبت‌نام</button>
        </div>

        <div className="field">
          <label>نوع حساب کاربری</label>
          <div className="auth-tabs" style={{ marginBottom: 0 }}>
            <button type="button" className={`auth-tab ${role === 'user' ? 'active' : ''}`} onClick={() => setRole('user')}>
              کاربر
            </button>
            <button type="button" className={`auth-tab ${role === 'admin' ? 'active' : ''}`} onClick={() => setRole('admin')}>
              مدیر سیستم
            </button>
          </div>
        </div>

        <div className="field">
          <label>ایمیل یا شماره موبایل</label>
          <div className="auth-input-wrap">
            <span className="ai-icon"><Icon name="user" size={18} /></span>
            <input
              className="input"
              placeholder="example@email.com یا 0912xxxxxxx"
              value={identity}
              onChange={(e) => setIdentity(e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label>رمز عبور</label>
          <div className="auth-input-wrap">
            <span className="ai-icon"><Icon name="lock" size={18} /></span>
            <input
              className="input"
              type={showPass ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" className="ai-toggle" onClick={() => setShowPass((s) => !s)} aria-label="نمایش رمز">
              <Icon name={showPass ? 'eyeOff' : 'eye'} size={18} />
            </button>
          </div>
        </div>

        <div className="auth-forgot">
          <button type="button" onClick={() => navigate('/forgot-password')}>فراموشی رمز عبور؟</button>
        </div>

        <button type="submit" className="btn btn-primary">
          <Icon name="logout" size={18} style={{ transform: 'scaleX(-1)' }} /> ورود به حساب
        </button>

        <div className="auth-demo">
          برای ورود آزمایشی هر ایمیل/موبایل و رمزی (حداقل ۴ کاراکتر) را وارد کنید.
          <br />
          برای دیدن پنل مدیریت، گزینه‌ی «مدیر سیستم» را انتخاب کنید.
        </div>

        <div className="auth-foot">
          حساب کاربری ندارید؟ <button type="button" onClick={() => navigate('/signup')}>ثبت‌نام کنید</button>
        </div>
      </form>
    </div>
  );
}
