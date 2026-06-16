import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { fa, VIOLATION_TYPES } from '../data/mock';
import Icon from '../components/Icon';
import Plate from '../components/Plate';

export default function AdminViolations() {
  const { violations, parkings, resolveViolation, addViolation, showToast } = useApp();
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ type: VIOLATION_TYPES[0], parkingName: parkings[0].name, p1: '', letter: 'ب', p2: '', region: '', fine: '150000' });

  const list = violations.filter((v) => (filter === 'all' ? true : v.status === filter));
  const openCount = violations.filter((v) => v.status === 'open').length;

  const submit = () => {
    if (!form.p1 || !form.p2 || !form.region) { showToast('شماره پلاک را کامل وارد کنید', 'danger'); return; }
    addViolation({
      plate: { p1: form.p1, letter: form.letter, p2: form.p2, region: form.region },
      type: form.type, parkingName: form.parkingName, time: 'هم‌اکنون', fine: parseInt(form.fine, 10) || 0,
    });
    setOpen(false);
    setForm({ ...form, p1: '', p2: '', region: '' });
    showToast('تخلف جدید ثبت شد ✓');
  };

  return (
    <>
      <h2>مدیریت تخلفات</h2>
      <div className="ac-sub">{fa(openCount)} تخلف باز نیازمند رسیدگی</div>

      <div className="table-wrap">
        <div className="table-toolbar">
          {[{ k: 'all', l: 'همه' }, { k: 'open', l: 'باز' }, { k: 'resolved', l: 'رسیدگی‌شده' }].map((f) => (
            <button key={f.k} className={`filter-chip ${filter === f.k ? 'active' : ''}`} onClick={() => setFilter(f.k)}>{f.l}</button>
          ))}
          <button className="btn btn-primary btn-sm" style={{ marginInlineStart: 'auto' }} onClick={() => setOpen(true)}>
            <Icon name="plus" size={16} strokeWidth={2.2} /> ثبت تخلف
          </button>
        </div>
        <div className="table-scroll">
          <table className="atable">
            <thead>
              <tr><th>پلاک</th><th>نوع تخلف</th><th>پارکینگ</th><th>زمان</th><th>جریمه</th><th>وضعیت</th><th>عملیات</th></tr>
            </thead>
            <tbody>
              {list.map((v) => (
                <tr key={v.id}>
                  <td><Plate plate={v.plate} size="sm" /></td>
                  <td className="fw-700">{v.type}</td>
                  <td>{v.parkingName}</td>
                  <td className="text-muted">{v.time}</td>
                  <td className="fw-700 text-danger">{fa(v.fine.toLocaleString('en-US'))} ت</td>
                  <td><span className={`badge ${v.status === 'open' ? 'badge-danger' : 'badge-success'}`}>{v.status === 'open' ? 'باز' : 'رسیدگی‌شده'}</span></td>
                  <td>
                    {v.status === 'open' ? (
                      <button className="btn btn-ghost btn-sm" onClick={() => { resolveViolation(v.id); showToast('تخلف رسیدگی شد ✓'); }}>
                        <Icon name="check" size={15} strokeWidth={2.4} /> رسیدگی
                      </button>
                    ) : <span className="text-success row gap-6 center"><Icon name="checkCircle" size={16} /> انجام شد</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="admin-overlay" onClick={() => setOpen(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 14px', fontSize: 18 }}>ثبت تخلف جدید</h3>
            <div className="field">
              <label>نوع تخلف</label>
              <select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {VIOLATION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label>پارکینگ</label>
              <select className="select" value={form.parkingName} onChange={(e) => setForm({ ...form, parkingName: e.target.value })}>
                {parkings.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label>شماره پلاک</label>
              <div className="row gap-8 ltr" style={{ flexDirection: 'row-reverse' }}>
                <input className="input" style={{ textAlign: 'center' }} placeholder="۶۶" maxLength={2} value={form.p1} onChange={(e) => setForm({ ...form, p1: e.target.value })} />
                <input className="input" style={{ flex: '0 0 64px', textAlign: 'center' }} placeholder="ب" maxLength={2} value={form.letter} onChange={(e) => setForm({ ...form, letter: e.target.value })} />
                <input className="input" style={{ textAlign: 'center' }} placeholder="۷۴۵" maxLength={3} value={form.p2} onChange={(e) => setForm({ ...form, p2: e.target.value })} />
                <input className="input" style={{ flex: '0 0 56px', textAlign: 'center' }} placeholder="۱۲" maxLength={2} value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
              </div>
            </div>
            <div className="field">
              <label>مبلغ جریمه (تومان)</label>
              <input className="input ltr" style={{ textAlign: 'center' }} inputMode="numeric" value={form.fine} onChange={(e) => setForm({ ...form, fine: e.target.value.replace(/\D/g, '') })} />
            </div>
            <button className="btn btn-primary mt-8" onClick={submit}>ثبت تخلف</button>
            <button className="btn btn-ghost mt-8" onClick={() => setOpen(false)}>انصراف</button>
          </div>
        </div>
      )}
    </>
  );
}
