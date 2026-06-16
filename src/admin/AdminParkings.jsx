import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { fa, toman, STATUS_LABELS } from '../data/mock';
import Icon from '../components/Icon';

const occColor = (rate) => (rate >= 90 ? 'var(--danger)' : rate >= 60 ? '#d97706' : 'var(--success)');

export default function AdminParkings() {
  const { parkings, updateParkingCapacity, showToast } = useApp();
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({ total: 0, free: 0 });

  const openEdit = (p) => { setEdit(p); setForm({ total: p.totalCapacity, free: p.freeSpots }); };
  const save = () => {
    const total = parseInt(form.total, 10) || 0;
    const free = Math.min(parseInt(form.free, 10) || 0, total);
    updateParkingCapacity(edit.id, total, free);
    setEdit(null);
    showToast('ظرفیت پارکینگ به‌روزرسانی شد ✓');
  };

  return (
    <>
      <h2>مدیریت پارکینگ‌ها</h2>
      <div className="ac-sub">مشاهده و مدیریت ظرفیت، نرخ و وضعیت پارکینگ‌ها</div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <span className="fw-700">{fa(parkings.length)} پارکینگ ثبت‌شده</span>
          <button className="btn btn-primary btn-sm" style={{ marginInlineStart: 'auto' }} onClick={() => showToast('فرم افزودن پارکینگ جدید', 'info')}>
            <Icon name="plus" size={16} strokeWidth={2.2} /> افزودن پارکینگ
          </button>
        </div>
        <div className="table-scroll">
          <table className="atable">
            <thead>
              <tr>
                <th>نام پارکینگ</th><th>ظرفیت کل</th><th>اشغال</th><th>خالی</th>
                <th>نرخ ساعتی</th><th>میزان اشغال</th><th>وضعیت</th><th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {parkings.map((p) => {
                const occupied = p.totalCapacity - p.freeSpots;
                const rate = Math.round((occupied / p.totalCapacity) * 100);
                const st = STATUS_LABELS[p.status];
                return (
                  <tr key={p.id}>
                    <td>
                      <div className="fw-700">{p.name}</div>
                      <div className="text-xs text-muted">{p.address}</div>
                    </td>
                    <td className="fw-700">{fa(p.totalCapacity)}</td>
                    <td>{fa(occupied)}</td>
                    <td className={p.freeSpots ? 'text-success fw-700' : 'text-danger fw-700'}>{fa(p.freeSpots)}</td>
                    <td>{fa(p.hourlyRate.toLocaleString('en-US'))} ت</td>
                    <td>
                      <span className="occ-bar"><i style={{ width: `${rate}%`, background: occColor(rate) }} /></span>
                      <span className="text-xs fw-700" style={{ marginInlineStart: 8 }}>{fa(rate)}٪</span>
                    </td>
                    <td><span className={`badge badge-${st.tone}`}>{st.label}</span></td>
                    <td>
                      <button className="icon-act" onClick={() => openEdit(p)} aria-label="ویرایش"><Icon name="edit" size={16} /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {edit && (
        <div className="admin-overlay" onClick={() => setEdit(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 4px', fontSize: 18 }}>ویرایش ظرفیت</h3>
            <p className="text-muted text-sm" style={{ marginTop: 0 }}>{edit.name}</p>
            <div className="field mt-12">
              <label>ظرفیت کل</label>
              <input className="input ltr" style={{ textAlign: 'center' }} inputMode="numeric" value={form.total} onChange={(e) => setForm({ ...form, total: e.target.value.replace(/\D/g, '') })} />
            </div>
            <div className="field">
              <label>جای خالی</label>
              <input className="input ltr" style={{ textAlign: 'center' }} inputMode="numeric" value={form.free} onChange={(e) => setForm({ ...form, free: e.target.value.replace(/\D/g, '') })} />
            </div>
            <button className="btn btn-primary mt-8" onClick={save}>ذخیره تغییرات</button>
            <button className="btn btn-ghost mt-8" onClick={() => setEdit(null)}>انصراف</button>
          </div>
        </div>
      )}
    </>
  );
}
