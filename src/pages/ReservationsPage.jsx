import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa, toman, getParking } from '../data/mock';
import AppBar from '../components/AppBar';
import Plate from '../components/Plate';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import './ReservationsPage.css';

const STATUS_META = {
  active: { label: 'فعال', tone: 'success', dot: '#16a34a' },
  upcoming: { label: 'پیش‌رو', tone: 'primary', dot: '#2563eb' },
  done: { label: 'پایان‌یافته', tone: 'muted', dot: '#94a3b8' },
  cancelled: { label: 'لغو شده', tone: 'danger', dot: '#ef4444' },
};

const TABS = [
  { key: 'active', label: 'فعال و پیش‌رو' },
  { key: 'history', label: 'تاریخچه' },
];

export default function ReservationsPage() {
  const navigate = useNavigate();
  const { reservations, vehicles, cancelReservation, extendReservation, showToast } = useApp();
  const [tab, setTab] = useState('active');
  const [extendFor, setExtendFor] = useState(null);
  const [cancelFor, setCancelFor] = useState(null);
  const [extendHours, setExtendHours] = useState(1);

  const activeList = reservations.filter((r) => ['active', 'upcoming'].includes(r.status));
  const historyList = reservations.filter((r) => ['done', 'cancelled'].includes(r.status));
  const list = tab === 'active' ? activeList : historyList;

  // hourly rate of the reservation's parking (for the extension price)
  const extendRate = extendFor ? (getParking(extendFor.parkingId)?.hourlyRate || 40000) : 40000;

  const doExtend = () => {
    const extraCost = extendRate * extendHours;
    extendReservation(extendFor.id, extendHours, extraCost);
    showToast(`رزرو ${fa(extendHours)} ساعت تمدید شد ✓ (${toman(extraCost)} به بدهی اضافه شد)`);
    setExtendFor(null);
    setExtendHours(1);
  };
  const doCancel = () => {
    cancelReservation(cancelFor.id);
    showToast('رزرو لغو شد و جایگاه آزاد گردید', 'info');
    setCancelFor(null);
  };

  return (
    <div className="screen-pad fade-in">
      <AppBar title="رزروهای من" back={false} right={
        <button className="appbar-btn" onClick={() => navigate('/')} aria-label="رزرو جدید">
          <Icon name="plus" size={24} strokeWidth={2} />
        </button>
      } />

      {/* tabs */}
      <div className="res-tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`res-tab ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            <span className="res-tab-count">{fa(t.key === 'active' ? activeList.length : historyList.length)}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <div className="em-ic"><Icon name="calendar" size={34} /></div>
          <div className="fw-700" style={{ color: 'var(--ink)' }}>رزروی وجود ندارد</div>
          <div className="text-sm mt-8">برای رزرو جای پارک به صفحه خانه بروید.</div>
          <button className="btn btn-ghost btn-sm mt-16" style={{ margin: '16px auto 0' }} onClick={() => navigate('/')}>
            رزرو جدید
          </button>
        </div>
      ) : (
        list.map((r) => {
          const v = vehicles.find((veh) => veh.id === r.vehicleId);
          const sm = STATUS_META[r.status];
          return (
            <div className="res-card pop-in" key={r.id}>
              <div className="res-card-top">
                <div className="res-logo"><Icon name="parking" size={22} /></div>
                <div className="grow">
                  <div className="res-name">{r.parkingName}</div>
                  <div className="res-code">کد رزرو: {r.code}</div>
                </div>
                <span className={`badge badge-${sm.tone}`}>
                  <span className="dot" style={{ background: sm.dot }} /> {sm.label}
                </span>
              </div>

              <div className="res-meta-grid">
                <div className="rmg">
                  <span className="rmg-l"><Icon name="calendar" size={14} /> تاریخ</span>
                  <span className="rmg-v">{r.date}</span>
                </div>
                <div className="rmg">
                  <span className="rmg-l"><Icon name="clock" size={14} /> ساعت ورود</span>
                  <span className="rmg-v">{r.startTime}</span>
                </div>
                <div className="rmg">
                  <span className="rmg-l"><Icon name="layers" size={14} /> نوع</span>
                  <span className="rmg-v">{r.typeLabel}</span>
                </div>
                <div className="rmg">
                  <span className="rmg-l"><Icon name="pin" size={14} /> جایگاه</span>
                  <span className="rmg-v">{r.spot}</span>
                </div>
              </div>

              <div className="res-card-foot">
                <div className="row gap-8 center">
                  {v && <Plate plate={v.plate} size="sm" />}
                  <span className="text-sm fw-700">{toman(r.amount)}</span>
                </div>
                {(r.status === 'active' || r.status === 'upcoming') && (
                  <div className="row gap-8">
                    <button className="btn btn-ghost btn-sm" onClick={() => setExtendFor(r)}>
                      <Icon name="clockPlus" size={16} /> تمدید
                    </button>
                    <button className="btn btn-danger-outline btn-sm" onClick={() => setCancelFor(r)}>
                      لغو
                    </button>
                  </div>
                )}
                {r.status === 'done' && (
                  <button className="btn btn-ghost btn-sm" onClick={() => showToast('رسید رزرو', 'info')}>
                    <Icon name="receipt" size={16} /> رسید
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}

      {/* extend modal */}
      <Modal open={!!extendFor} onClose={() => setExtendFor(null)}>
        <h3 style={{ margin: '0 0 4px', fontSize: 18 }}>تمدید رزرو</h3>
        <p className="text-muted text-sm" style={{ marginTop: 0 }}>
          {extendFor?.parkingName} — جایگاه {extendFor?.spot}
        </p>
        <div className="field mt-12">
          <label>مدت تمدید</label>
          <div className="stepper">
            <button onClick={() => setExtendHours((h) => Math.max(1, h - 1))}><Icon name="minus" size={18} strokeWidth={2.4} /></button>
            <span className="step-val">{fa(extendHours)} ساعت</span>
            <button onClick={() => setExtendHours((h) => Math.min(12, h + 1))}><Icon name="plus" size={18} strokeWidth={2.4} /></button>
          </div>
        </div>
        <div className="card card-pad" style={{ background: 'var(--surface-2)', boxShadow: 'none', marginBottom: 12 }}>
          <div className="summary-total" style={{ border: 'none', margin: 0, padding: 0 }}>
            <span className="st-label">هزینه تمدید</span>
            <span className="st-value">{toman(extendRate * extendHours)}</span>
          </div>
        </div>
        <button className="btn btn-primary" onClick={doExtend}>تأیید تمدید</button>
        <button className="btn btn-ghost mt-8" onClick={() => setExtendFor(null)}>انصراف</button>
      </Modal>

      {/* cancel modal */}
      <Modal open={!!cancelFor} onClose={() => setCancelFor(null)}>
        <div style={{ textAlign: 'center' }}>
          <div className="em-ic" style={{ background: 'var(--danger-soft)', color: 'var(--danger)', margin: '4px auto 14px' }}>
            <Icon name="alert" size={32} />
          </div>
          <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>لغو رزرو</h3>
          <p className="text-muted text-sm" style={{ marginTop: 0 }}>
            آیا از لغو رزرو {cancelFor?.parkingName} مطمئن هستید؟ جایگاه آزاد می‌شود و در صورت پرداخت، وجه مسترد می‌گردد.
          </p>
        </div>
        <button className="btn btn-primary" style={{ background: 'var(--danger)', boxShadow: 'none' }} onClick={doCancel}>
          بله، لغو کن
        </button>
        <button className="btn btn-ghost mt-8" onClick={() => setCancelFor(null)}>بازگشت</button>
      </Modal>
    </div>
  );
}
