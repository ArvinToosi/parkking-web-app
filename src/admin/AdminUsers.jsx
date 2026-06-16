import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { fa } from '../data/mock';
import Icon from '../components/Icon';

export default function AdminUsers() {
  const { adminUsers, toggleUserStatus, showToast } = useApp();
  const [q, setQ] = useState('');
  const list = adminUsers.filter((u) => (q ? (u.name.includes(q) || u.phone.includes(q)) : true));

  return (
    <>
      <h2>مدیریت کاربران</h2>
      <div className="ac-sub">{fa(adminUsers.length)} کاربر ثبت‌شده در سیستم</div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <span className="fw-700">فهرست کاربران</span>
          <div className="at-search" style={{ marginInlineStart: 'auto', display: 'flex' }}>
            <Icon name="search" size={15} />
            <input placeholder="جستجوی نام یا موبایل..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="table-scroll">
          <table className="atable">
            <thead>
              <tr><th>کاربر</th><th>موبایل</th><th>خودرو</th><th>رزروها</th><th>بدهی</th><th>تاریخ عضویت</th><th>وضعیت</th><th>عملیات</th></tr>
            </thead>
            <tbody>
              {list.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="row gap-8 center">
                      <span className="lr-icon" style={{ width: 36, height: 36, borderRadius: 10 }}><Icon name="user" size={18} /></span>
                      <div>
                        <div className="fw-700">{u.name}</div>
                        <div className="text-xs text-muted ltr" style={{ textAlign: 'right' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="ltr" style={{ textAlign: 'right' }}>{u.phone}</td>
                  <td>{fa(u.vehicles)}</td>
                  <td>{fa(u.reservations)}</td>
                  <td className={u.debt ? 'text-danger fw-700' : 'text-success'}>{u.debt ? fa(u.debt.toLocaleString('en-US')) + ' ت' : 'بدون بدهی'}</td>
                  <td className="text-muted ltr" style={{ textAlign: 'right' }}>{u.joined}</td>
                  <td><span className={`badge ${u.status === 'active' ? 'badge-success' : 'badge-danger'}`}>{u.status === 'active' ? 'فعال' : 'مسدود'}</span></td>
                  <td>
                    <button
                      className={`icon-act ${u.status === 'active' ? 'danger' : 'success'}`}
                      title={u.status === 'active' ? 'مسدودسازی' : 'فعال‌سازی'}
                      onClick={() => { toggleUserStatus(u.id); showToast(u.status === 'active' ? 'کاربر مسدود شد' : 'کاربر فعال شد', u.status === 'active' ? 'danger' : 'success'); }}
                    >
                      <Icon name={u.status === 'active' ? 'lock' : 'check'} size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
