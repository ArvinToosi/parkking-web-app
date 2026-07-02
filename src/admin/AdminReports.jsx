import { useApp } from '../context/AppContext';
import { fa, toman, revenueSeries, adminLedger, LEDGER_TYPE_META } from '../data/mock';
import Icon from '../components/Icon';

export default function AdminReports() {
  const { transactions, adminUsers, parkings, showToast } = useApp();

  const weekRevenue = revenueSeries.reduce((s, d) => s + d.value, 0) * 1_000_000;
  const avgDaily = Math.round(weekRevenue / revenueSeries.length);
  const txCount = adminLedger.length + transactions.length;
  const systemDebt = adminUsers.reduce((s, u) => s + u.debt, 0);
  const maxRev = Math.max(...revenueSeries.map((d) => d.value));

  // revenue share per parking (estimated from occupancy & rate) — top 6
  const shares = parkings
    .map((p) => ({ name: p.name, val: (p.totalCapacity - p.freeSpots) * p.hourlyRate }))
    .sort((a, b) => b.val - a.val)
    .slice(0, 6);
  const totalShare = shares.reduce((s, x) => s + x.val, 0) || 1;

  const kpis = [
    { ic: 'wallet', tone: 'success', value: fa(weekRevenue.toLocaleString('en-US')), label: 'درآمد هفته (تومان)' },
    { ic: 'chart', tone: 'primary', value: fa(avgDaily.toLocaleString('en-US')), label: 'میانگین روزانه' },
    { ic: 'receipt', tone: 'warning', value: fa(txCount), label: 'تعداد تراکنش‌ها' },
    { ic: 'alert', tone: 'danger', value: fa(systemDebt.toLocaleString('en-US')), label: 'بدهی معوق کاربران' },
  ];
  const toneVar = { primary: 'var(--primary)', danger: 'var(--danger)', success: 'var(--success)', warning: '#d97706' };
  const toneBg = { primary: 'var(--primary-soft)', danger: 'var(--danger-soft)', success: 'var(--success-soft)', warning: 'var(--warning-soft)' };

  return (
    <>
      <div className="row between center" style={{ marginBottom: 4 }}>
        <h2 style={{ margin: 0 }}>گزارش‌های مالی و آماری</h2>
        <button className="btn btn-primary btn-sm" onClick={() => showToast('گزارش با فرمت Excel آماده دانلود شد', 'success')}>
          <Icon name="doc" size={16} /> خروجی گزارش
        </button>
      </div>
      <div className="ac-sub">تحلیل درآمد، تراکنش‌ها و عملکرد مالی پارکینگ‌ها</div>

      <div className="kpi-grid">
        {kpis.map((k) => (
          <div className="kpi" key={k.label}>
            <div className="kpi-top"><div className="kpi-ic" style={{ background: toneBg[k.tone], color: toneVar[k.tone] }}><Icon name={k.ic} size={24} /></div></div>
            <div className="kpi-value" style={{ fontSize: 22 }}>{k.value}</div>
            <div className="kpi-label">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="admin-grid" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
        <div className="admin-card">
          <div className="admin-card-head"><h3>روند درآمد هفتگی</h3></div>
          <div className="bars">
            {revenueSeries.map((d) => (
              <div className="bar-col" key={d.day}>
                <span className="bar-val">{fa(d.value)}م</span>
                <div className="bar-fill" style={{ height: `${(d.value / maxRev) * 100}%` }} />
                <span className="bar-label">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-head"><h3>سهم درآمد پارکینگ‌ها</h3></div>
          {shares.map((s, i) => {
            const pct = Math.round((s.val / totalShare) * 100);
            const colors = ['var(--primary)', 'var(--success)', '#d97706', 'var(--danger)', '#8b5cf6'];
            return (
              <div key={s.name} style={{ marginBottom: 12 }}>
                <div className="row between text-sm" style={{ marginBottom: 5 }}>
                  <span className="fw-700" style={{ fontSize: 12.5 }}>{s.name}</span>
                  <span className="text-muted">{fa(pct)}٪</span>
                </div>
                <span className="occ-bar" style={{ width: '100%', height: 9 }}><i style={{ width: `${pct}%`, background: colors[i % colors.length] }} /></span>
              </div>
            );
          })}
        </div>
      </div>

      {/* full financial ledger — sample payments, reservations & fines */}
      <div className="admin-card" style={{ padding: 0, marginTop: 16 }}>
        <div className="admin-card-head" style={{ padding: '16px 18px 0' }}>
          <h3>صورت گردش مالی اخیر</h3>
          <span className="ach-link">{fa(adminLedger.length)} تراکنش</span>
        </div>
        <div className="table-scroll" style={{ marginTop: 12 }}>
          <table className="atable">
            <thead>
              <tr>
                <th>شماره تراکنش</th>
                <th>کاربر</th>
                <th>نوع</th>
                <th>شرح</th>
                <th>پارکینگ</th>
                <th>مبلغ</th>
                <th>روش پرداخت</th>
                <th>تاریخ</th>
                <th>وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {adminLedger.map((t) => {
                const meta = LEDGER_TYPE_META[t.type];
                return (
                  <tr key={t.id}>
                    <td className="ltr fw-700" style={{ fontSize: 12 }}>{t.id}</td>
                    <td className="fw-700">{t.user}</td>
                    <td><span className={`badge badge-${meta.tone}`}>{meta.label}</span></td>
                    <td>{t.title}</td>
                    <td className="text-muted">{t.parkingName}</td>
                    <td className={`fw-700 ${t.type === 'refund' || t.type === 'debt' ? 'text-danger' : 'text-success'}`}>
                      {toman(t.amount)}
                    </td>
                    <td className="text-muted">{t.method}</td>
                    <td className="text-muted">{t.date} • {t.time}</td>
                    <td>
                      <span className={`badge ${t.status === 'paid' ? 'badge-success' : t.status === 'unpaid' ? 'badge-danger' : 'badge-muted'}`}>
                        {t.status === 'paid' ? 'پرداخت‌شده' : t.status === 'unpaid' ? 'پرداخت‌نشده' : 'مسترد شده'}
                      </span>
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
