import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import AppBar from '../components/AppBar';
import Icon from '../components/Icon';

export default function EditProfilePage() {
  const navigate = useNavigate();
  const { user, setUser, showToast } = useApp();
  const [form, setForm] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    email: user.email,
  });

  const save = () => {
    setUser({
      ...user,
      ...form,
      fullName: `${form.firstName} ${form.lastName}`,
    });
    showToast('اطلاعات پروفایل ذخیره شد ✓');
    setTimeout(() => navigate('/profile'), 600);
  };

  return (
    <div className="screen-pad fade-in">
      <AppBar title="اطلاعات حساب کاربری" />

      <div className="card card-pad" style={{ textAlign: 'center', paddingTop: 22, paddingBottom: 22 }}>
        <div style={{ position: 'relative', width: 96, height: 96, margin: '0 auto' }}>
          <Icon name="user" size={48} style={{ width: 96, height: 96, borderRadius: '50%', background: '#d9e2ee', color: '#9fb0c4', padding: 20 }} />
          <button className="ph-cam" style={{ width: 32, height: 32 }} onClick={() => showToast('تغییر تصویر', 'info')}>
            <Icon name="cameraFill" size={16} />
          </button>
        </div>
        <div className="fw-800 mt-12" style={{ fontSize: 17, marginTop: 12 }}>{form.firstName} {form.lastName}</div>
        <div className="text-sm text-muted">عضو از {user.memberSince}</div>
      </div>

      <div className="card card-pad mt-16">
        <div className="row gap-8">
          <div className="field grow">
            <label><Icon name="user" size={14} /> نام</label>
            <input className="input" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
          </div>
          <div className="field grow">
            <label><Icon name="user" size={14} /> نام خانوادگی</label>
            <input className="input" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
          </div>
        </div>
        <div className="field">
          <label><Icon name="phone" size={14} /> شماره موبایل</label>
          <input className="input ltr" style={{ textAlign: 'right' }} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label><Icon name="mail" size={14} /> ایمیل</label>
          <input className="input ltr" style={{ textAlign: 'right' }} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
      </div>

      <button className="btn btn-primary mt-16" onClick={save}>ذخیره تغییرات</button>
      <button className="btn btn-ghost mt-8" onClick={() => navigate(-1)}>انصراف</button>
    </div>
  );
}
