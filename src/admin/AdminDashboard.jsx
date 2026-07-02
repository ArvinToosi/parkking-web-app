import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa, toman, revenueSeries, STATUS_LABELS } from '../data/mock';
import Icon from '../components/Icon';
import Plate from '../components/Plate';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { parkings, reservations, transactions, violations, sessions } = useApp();
  const goReports = () => navigate('/admin/reports');

  const totalCapacity = parkings.reduce((s, p) => s + p.totalCapacity, 0);
  const totalFree = parkings.reduce((s, p) => s + p.freeSpots, 0);
  const occupied = totalCapacity - totalFree;
  const occRate = Math.round((occupied / totalCapacity) * 100);
  const activeRes = reservations.filter((r) => ['active', 'upcoming'].includes(r.status)).length;
  const paidRevenue = transactions.filter((t) => t.status === 'paid').reduce((s, t) => s + t.amount, 0);
  const openViolations = violations.filter((v) => v.status === 'open').length;
  const todayRevenue = revenueSeries[revenueSeries.length - 1].value * 1_000_000;
  const maxRev = Math.max(...revenueSeries.map((d) => d.value));

  const kpis = [
    { ic: 'parking', tone: 'primary', value: fa(totalCapacity), label: 'کل ظرفیت پارکینگ', trend: '+۴٪', up: true },
    { ic: 'car', tone: 'danger', value: `${fa(occupied)} (${fa(occRate)}٪)`, label: 'جایگاه اشغال‌شده', trend: '+۱۲٪', up: true },
    { ic: 'calendar', tone: 'success', value: fa(activeRes), label: 'رزروهای فعال', trend: '+۸٪', up: true },
    { ic: 'wallet', tone: 'warning', value: fa((todayRevenue).toLocaleString('en-US')), label: 'درآمد امروز (تومان)', trend: '+۱۸٪', up: true, link: true },
  ];

  const toneVar = { primary: 'var(--primary)', danger: 'var(--danger)', success: 'var(--success)', warning: '#d97706' };
  const toneBg = { primary: 'var(--primary-soft)', danger: 'var(--danger-soft)', success: 'var(--success-soft)', warning: 'var(--warning-soft)' };

  return (
    <>
      <h2>سلام، خوش آمدید 👋</h2>
      <div className="ac-sub">نمای کلی وضعیت سیستم پارکینگ به‌صورت لحظه‌ای</div>

      {/* KPIs */}
      <div className="kpi-grid">
        {kpis.map((k) => (
          <div
            className={`kpi ${k.link ? 'clickable' : ''}`}
            key={k.label}
            onClick={k.link ? goReports : undefined}
            title={k.link ? 'مشاهده گردش مالی کامل' : undefined}
          >
            <div className="kpi-top">
              <div className="kpi-ic" style={{ background: toneBg[k.tone], color: toneVar[k.tone] }}>
                <Icon name={k.ic} size={24} />
              </div>
              <span className={`kpi-trend ${k.up ? 'up' : 'down'}`}>{k.trend}</span>
            </div>
            <div className="kpi-value">{k.value}</div>
            <div className="kpi-label">{k.label}</div>
          </div>
        ))}
      </div>

      {/* charts row — clicking the revenue chart drills into the financial reports */}
      <div className="admin-grid" style={{ gridTemplateColumns: '1.6fr 1fr', marginBottom: 16 }}>
        <div
          className="admin-card clickable"
          onClick={goReports}
          role="link"
          title="مشاهده گردش مالی کامل"
        >
          <div className="admin-card-head">
            <h3>درآمد و گردش مالی هفت روز اخیر</h3>
            <span className="ach-link go">
              مشاهده گردش مالی کامل
              <Icon name="chevronLeft" size={14} />
            </span>
          </div>
          <div className="bars clickable">
            {revenueSeries.map((d) => (
              <div className="bar-col" key={d.day} title={`${d.day} — ${fa(d.value)} میلیون تومان`}>
                <span className="bar-val">{fa(d.value)}م</span>
                <div className="bar-fill" style={{ height: `${(d.value / maxRev) * 100}%` }} />
                <span className="bar-label">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="admin-card clickable"
          onClick={goReports}
          role="link"
          title="مشاهده آمار کامل"
        >
          <div className="admin-card-head"><h3>نرخ اشغال کل</h3></div>
          <div className="donut-wrap">
            <div className="donut" style={{ position: 'relative', background: `conic-gradient(var(--primary) 0% ${occRate}%, var(--line) ${occRate}% 100%)` }}>
              <div className="donut-center">
                <div className="dc-val">{fa(occRate)}٪</div>
                <div className="dc-label">اشغال</div>
              </div>
            </div>
            <div className="donut-legend">
              <div className="legend-row"><span className="lg-dot" style={{ background: 'var(--primary)' }} /> اشغال‌شده <span className="lg-val">{fa(occupied)}</span></div>
              <div className="legend-row"><span className="lg-dot" style={{ background: 'var(--line-strong)' }} /> خالی <span className="lg-val">{fa(totalFree)}</span></div>
              <div className="divider" />
              <div className="legend-row"><span className="lg-dot" style={{ background: 'var(--success)' }} /> مجموع <span className="lg-val">{fa(totalCapacity)}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* tables row */}
      <div className="admin-grid" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        <div className="admin-card" style={{ padding: 0 }}>
          <div className="admin-card-head" style={{ padding: '16px 18px 0' }}>
            <h3>خودروهای حاضر در پارکینگ</h3>
            <span className="ach-link">{fa(sessions.length)} خودرو</span>
          </div>
          <div className="table-scroll" style={{ marginTop: 12 }}>
            <table className="atable" style={{ minWidth: 0 }}>
              <thead><tr><th>پلاک</th><th>پارکینگ</th><th>جایگاه</th><th>ورود</th></tr></thead>
              <tbody>
                {sessions.slice(0, 5).map((s) => (
                  <tr key={s.id}>
                    <td><Plate plate={s.plate} size="sm" /></td>
                    <td>{s.parkingName}</td>
                    <td className="fw-700">{s.spot}</td>
                    <td className="text-muted">{s.entryTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-head">
            <h3>آخرین تخلفات</h3>
            {openViolations > 0 && <span className="badge badge-danger">{fa(openViolations)} باز</span>}
          </div>
          {violations.slice(0, 4).map((v) => (
            <div className="list-row" key={v.id} style={{ padding: '10px 0' }}>
              <span className="lr-icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)', width: 38, height: 38 }}>
                <Icon name="alert" size={18} />
              </span>
              <div className="lr-body">
                <div className="lr-title" style={{ fontSize: 13.5 }}>{v.type}</div>
                <div className="lr-sub">{v.parkingName} • {v.time}</div>
              </div>
              <span className={`badge ${v.status === 'open' ? 'badge-danger' : 'badge-success'}`}>
                {v.status === 'open' ? 'باز' : 'رسیدگی‌شده'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
