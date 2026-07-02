import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import Toast from '../components/Toast';
import '../pages/Auth.css';
import './admin.css';

// Dedicated admin credentials — this page is the only way into the panel.
const ADMIN_USERNAME = 'parkking_admin';
const ADMIN_PASSWORD = 'Admin@1404';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { auth, login, showToast } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  if (auth.isAuthenticated && auth.role === 'admin') return <Navigate to="/admin" replace />;

  const submit = (e) => {
    e.preventDefault();
    if (username.trim() !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      showToast('نام کاربری یا رمز عبور مدیر اشتباه است', 'danger');
      return;
    }
    login({ name: 'مدیر ارشد سیستم', email: 'admin@parkking.ir' }, 'admin');
    showToast('ورود به پنل مدیریت ✓');
    navigate('/admin', { replace: true });
  };

  return (
    <div className="alogin">
      <Toast />
      <form className="alogin-card pop-in" onSubmit={submit}>
        <div className="alogin-head">
          <div className="alogin-logo"><Logo size={44} color="#fff" /></div>
          <h1>پنل مدیریت پارک کینگ</h1>
          <p>ورود مخصوص مدیر سیستم — دسترسی کاربران عادی مجاز نیست</p>
        </div>

        <div className="field">
          <label>نام کاربری مدیر</label>
          <div className="auth-input-wrap">
            <span className="ai-icon"><Icon name="user" size={18} /></span>
            <input
              className="input"
              placeholder="نام کاربری"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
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
              autoComplete="current-password"
            />
            <button type="button" className="ai-toggle" onClick={() => setShowPass((s) => !s)} aria-label="نمایش رمز">
              <Icon name={showPass ? 'eyeOff' : 'eye'} size={18} />
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          <Icon name="lock" size={18} /> ورود به پنل مدیریت
        </button>

        <div className="alogin-hint">
          اطلاعات ورود آزمایشی مدیر:
          <br />
          نام کاربری: <b className="ltr">parkking_admin</b> — رمز: <b className="ltr">Admin@1404</b>
        </div>
      </form>
    </div>
  );
}
