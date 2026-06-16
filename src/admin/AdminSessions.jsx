import { useApp } from '../context/AppContext';
import { fa } from '../data/mock';
import Icon from '../components/Icon';
import Plate from '../components/Plate';

export default function AdminSessions() {
  const { sessions, endSession, showToast } = useApp();

  const exit = (s) => {
    endSession(s.id);
    showToast(`خروج خودرو ثبت شد و جایگاه ${s.spot} آزاد گردید ✓`);
  };

  return (
    <>
      <h2>مدیریت ورود و خروج خودرو</h2>
      <div className="ac-sub">خودروهای حاضر در پارکینگ‌ها به‌صورت لحظه‌ای</div>

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        <div className="kpi">
          <div className="kpi-top"><div className="kpi-ic" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}><Icon name="car" size={24} /></div></div>
          <div className="kpi-value">{fa(sessions.length)}</div>
          <div className="kpi-label">خودروی حاضر</div>
        </div>
        <div className="kpi">
          <div className="kpi-top"><div className="kpi-ic" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}><Icon name="calendar" size={24} /></div></div>
          <div className="kpi-value">{fa(sessions.filter((s) => s.kind === 'رزرو').length)}</div>
          <div className="kpi-label">ورود با رزرو</div>
        </div>
        <div className="kpi">
          <div className="kpi-top"><div className="kpi-ic" style={{ background: 'var(--warning-soft)', color: '#d97706' }}><Icon name="users" size={24} /></div></div>
          <div className="kpi-value">{fa(sessions.filter((s) => s.kind === 'حضوری').length)}</div>
          <div className="kpi-label">ورود حضوری</div>
        </div>
      </div>

      <div className="table-wrap" style={{ marginTop: 4 }}>
        <div className="table-toolbar">
          <span className="fw-700">نشست‌های فعال</span>
          <button className="btn btn-primary btn-sm" style={{ marginInlineStart: 'auto' }} onClick={() => showToast('ثبت ورود دستی خودرو', 'info')}>
            <Icon name="plus" size={16} strokeWidth={2.2} /> ثبت ورود دستی
          </button>
        </div>
        <div className="table-scroll">
          <table className="atable">
            <thead>
              <tr><th>پلاک</th><th>مدل</th><th>پارکینگ</th><th>جایگاه</th><th>ساعت ورود</th><th>نوع ورود</th><th>عملیات</th></tr>
            </thead>
            <tbody>
              {sessions.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--muted)', padding: 28 }}>هیچ خودرویی در حال حاضر پارک نیست.</td></tr>
              ) : sessions.map((s) => (
                <tr key={s.id}>
                  <td><Plate plate={s.plate} size="sm" /></td>
                  <td>{s.model}</td>
                  <td>{s.parkingName}</td>
                  <td className="fw-700">{s.spot}</td>
                  <td className="text-muted">{s.entryTime}</td>
                  <td><span className={`badge ${s.kind === 'رزرو' ? 'badge-primary' : 'badge-warning'}`}>{s.kind}</span></td>
                  <td>
                    <button className="btn btn-danger-outline btn-sm" onClick={() => exit(s)}>
                      <Icon name="logout" size={15} /> ثبت خروج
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
