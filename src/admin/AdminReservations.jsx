import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { fa, toman } from '../data/mock';
import Icon from '../components/Icon';
import Plate from '../components/Plate';

const STATUS = {
  active: { label: 'فعال', tone: 'success' },
  upcoming: { label: 'پیش‌رو', tone: 'primary' },
  done: { label: 'پایان‌یافته', tone: 'muted' },
  cancelled: { label: 'لغو شده', tone: 'danger' },
};
const FILTERS = [
  { key: 'all', label: 'همه' },
  { key: 'active', label: 'فعال' },
  { key: 'upcoming', label: 'پیش‌رو' },
  { key: 'done', label: 'پایان‌یافته' },
  { key: 'cancelled', label: 'لغو شده' },
];

export default function AdminReservations() {
  const { reservations, vehicles, cancelReservation, showToast } = useApp();
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');

  const list = reservations
    .filter((r) => (filter === 'all' ? true : r.status === filter))
    .filter((r) => (q ? (r.parkingName.includes(q) || (r.code || '').includes(q)) : true));

  return (
    <>
      <h2>مدیریت رزروها</h2>
      <div className="ac-sub">مجموع {fa(reservations.length)} رزرو در سیستم</div>

      <div className="table-wrap">
        <div className="table-toolbar">
          {FILTERS.map((f) => (
            <button key={f.key} className={`filter-chip ${filter === f.key ? 'active' : ''}`} onClick={() => setFilter(f.key)}>
              {f.label}
              <span style={{ marginInlineStart: 6, opacity: 0.7 }}>
                {fa(f.key === 'all' ? reservations.length : reservations.filter((r) => r.status === f.key).length)}
              </span>
            </button>
          ))}
          <div className="at-search" style={{ marginInlineStart: 'auto', display: 'flex' }}>
            <Icon name="search" size={15} />
            <input placeholder="جستجوی کد یا پارکینگ..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="table-scroll">
          <table className="atable">
            <thead>
              <tr><th>کد رزرو</th><th>پارکینگ</th><th>خودرو</th><th>نوع</th><th>تاریخ</th><th>جایگاه</th><th>مبلغ</th><th>وضعیت</th><th>عملیات</th></tr>
            </thead>
            <tbody>
              {list.length === 0 ? (
                <tr><td colSpan={9} style={{ textAlign: 'center', color: 'var(--muted)', padding: 28 }}>رزرویی یافت نشد.</td></tr>
              ) : list.map((r) => {
                const v = vehicles.find((x) => x.id === r.vehicleId);
                const st = STATUS[r.status];
                return (
                  <tr key={r.id}>
                    <td className="fw-700 ltr" style={{ textAlign: 'right' }}>{r.code}</td>
                    <td>{r.parkingName}</td>
                    <td>{v ? <Plate plate={v.plate} size="sm" /> : '—'}</td>
                    <td><span className="badge badge-muted">{r.typeLabel}</span></td>
                    <td className="text-muted">{r.date}</td>
                    <td className="fw-700">{r.spot}</td>
                    <td className="fw-700">{fa(r.amount.toLocaleString('en-US'))} ت</td>
                    <td><span className={`badge badge-${st.tone}`}>{st.label}</span></td>
                    <td>
                      {['active', 'upcoming'].includes(r.status) ? (
                        <button className="icon-act danger" title="لغو رزرو" onClick={() => { cancelReservation(r.id); showToast('رزرو لغو شد', 'danger'); }}>
                          <Icon name="xCircle" size={16} />
                        </button>
                      ) : (
                        <button className="icon-act" title="مشاهده" onClick={() => showToast('جزئیات رزرو ' + r.code, 'info')}>
                          <Icon name="search" size={15} />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
