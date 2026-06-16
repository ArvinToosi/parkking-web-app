import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import './Auth.css';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [identity, setIdentity] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!identity.trim()) {
      showToast('ایمیل یا شماره موبایل را وارد کنید', 'danger');
      return;
    }
    setSent(true);
  };

  return (
    <div className="auth fade-in">
      <button className="auth-back" onClick={() => navigate('/login')}>
        <Icon name="chevronRight" size={18} /> بازگشت به ورود
      </button>

      <div className="auth-hero">
        <div className="auth-logo"><Icon name="lock" size={36} /></div>
        <h1 className="auth-title">فراموشی رمز عبور</h1>
        <div className="auth-sub">
          {sent ? 'لینک بازیابی برای شما ارسال شد' : 'برای بازیابی رمز، ایمیل یا موبایل خود را وارد کنید'}
        </div>
      </div>

      {sent ? (
        <div className="auth-card">
          <div className="auth-success">
            <div className="as-ic"><Icon name="checkCircle" size={40} /></div>
            <div className="fw-800" style={{ fontSize: 16 }}>کد بازیابی ارسال شد</div>
            <p className="text-muted text-sm" style={{ marginTop: 8 }}>
              یک پیامک/ایمیل حاوی لینک بازیابی رمز عبور به
              <br />
              <span className="ltr fw-700" style={{ color: 'var(--ink)' }}>{identity}</span>
              <br />
              ارسال شد. لطفاً صندوق ورودی خود را بررسی کنید.
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>بازگشت به صفحه ورود</button>
          <button className="btn btn-ghost mt-8" onClick={() => setSent(false)}>ارسال مجدد</button>
        </div>
      ) : (
        <form className="auth-card" onSubmit={submit}>
          <div className="field">
            <label>ایمیل یا شماره موبایل</label>
            <div className="auth-input-wrap">
              <span className="ai-icon"><Icon name="mail" size={18} /></span>
              <input
                className="input"
                placeholder="example@email.com یا 0912xxxxxxx"
                value={identity}
                onChange={(e) => setIdentity(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            <Icon name="send" size={17} /> ارسال کد بازیابی
          </button>
          <div className="auth-foot">
            رمز خود را به یاد آوردید؟ <button type="button" onClick={() => navigate('/login')}>ورود</button>
          </div>
        </form>
      )}
    </div>
  );
}
