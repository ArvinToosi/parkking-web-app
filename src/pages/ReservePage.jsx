import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa, toman, dailyRate, parseHour, WEEKDAYS } from '../data/mock';
import AppBar from '../components/AppBar';
import Plate from '../components/Plate';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import './ReservePage.css';

const RES_TYPES = [
  { key: 'short', icon: 'calendar', title: 'رزرو کوتاه‌مدت', sub: 'ساعتی / روزانه', label: 'کوتاه‌مدت' },
  { key: 'recurring', icon: 'refresh', title: 'رزرو تکرارشونده', sub: 'هفتگی / ماهانه', label: 'تکرارشونده' },
  { key: 'long', icon: 'layers', title: 'رزرو بلندمدت', sub: 'روزها / ماه‌ها', label: 'بلندمدت' },
];

const TIMES = ['۰۶:۰۰', '۰۷:۰۰', '۰۸:۰۰', '۰۹:۰۰', '۱۰:۰۰', '۱۱:۰۰', '۱۲:۰۰', '۱۳:۰۰', '۱۴:۰۰', '۱۵:۰۰', '۱۶:۰۰', '۱۷:۰۰', '۱۸:۰۰', '۱۹:۰۰', '۲۰:۰۰', '۲۱:۰۰', '۲۲:۰۰'];
const SERVICE_FEE = 5000;

export default function ReservePage() {
  const { parkingId } = useParams();
  const navigate = useNavigate();
  const { parkings, vehicles, createReservation, showToast } = useApp();

  const parking = parkings.find((p) => p.id === parkingId) || parkings[1];
  const full = parking.freeSpots <= 0;

  const [resType, setResType] = useState('short');
  const [vehicleId, setVehicleId] = useState(vehicles.find((v) => v.isDefault)?.id || vehicles[0].id);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // short-term
  const [duration, setDuration] = useState(3);
  const [entry, setEntry] = useState('۱۰:۰۰');

  // recurring
  const [recDays, setRecDays] = useState(['sat', 'mon', 'wed']);
  const [recStart, setRecStart] = useState('۰۸:۰۰');
  const [recEnd, setRecEnd] = useState('۱۲:۰۰');

  // long-term
  const [longDays, setLongDays] = useState(30);

  const vehicle = vehicles.find((v) => v.id === vehicleId) || vehicles[0];
  const dRate = dailyRate(parking);
  const hoursPerDay = Math.max(1, parseHour(recEnd) - parseHour(recStart));

  const { parkingCost, total } = useMemo(() => {
    let base = 0;
    if (resType === 'short') base = parking.hourlyRate * duration;
    else if (resType === 'recurring') base = parking.hourlyRate * hoursPerDay * recDays.length;
    else base = dRate * longDays;
    return { parkingCost: base, total: base + SERVICE_FEE };
  }, [resType, parking.hourlyRate, duration, hoursPerDay, recDays.length, dRate, longDays]);

  const typeLabel = RES_TYPES.find((t) => t.key === resType).label;

  const toggleDay = (key) =>
    setRecDays((d) => (d.includes(key) ? d.filter((x) => x !== key) : [...d, key]));

  // validation per type; returns error string or null
  const validate = () => {
    if (full) return 'ظرفیت این پارکینگ تکمیل است';
    if (resType === 'recurring') {
      if (recDays.length === 0) return 'حداقل یک روز هفته را انتخاب کنید';
      if (parseHour(recEnd) <= parseHour(recStart)) return 'ساعت پایان باید بعد از ساعت شروع باشد';
    }
    if (resType === 'long' && (longDays < 1 || longDays > 365)) return 'مدت رزرو باید بین ۱ تا ۳۶۵ روز باشد';
    return null;
  };

  // Build the type-specific reservation payload
  const buildPayload = () => {
    const dayLabels = WEEKDAYS.filter((w) => recDays.includes(w.key)).map((w) => w.label);
    const base = {
      parkingId: parking.id,
      parkingName: parking.name,
      vehicleId,
      type: resType,
      typeLabel,
      status: 'active',
      amount: total,
      code: 'PK' + Math.floor(1000 + Math.random() * 8999),
    };
    if (resType === 'short')
      return { ...base, date: 'امروز', startTime: entry, durationHours: duration };
    if (resType === 'recurring')
      return {
        ...base,
        date: dayLabels.join('، '),
        startTime: `${recStart} تا ${recEnd}`,
        durationHours: hoursPerDay,
        recurring: { days: recDays, start: recStart, end: recEnd },
      };
    return {
      ...base,
      date: `از امروز به مدت ${fa(longDays)} روز`,
      startTime: 'تمام‌روز',
      durationHours: 0,
      days: longDays,
    };
  };

  // Reserve WITHOUT payment → recorded as debt, then go to reservations
  const handleReserve = () => {
    const err = validate();
    if (err) { showToast(err, 'danger'); return; }
    const result = createReservation(buildPayload(), { paid: false });
    setConfirmOpen(false);
    if (!result) return;
    showToast(`رزرو ثبت شد ✓ جایگاه ${result.spot}`);
    setTimeout(() => navigate('/reservations'), 700);
  };

  // Reserve then go to the (simulated) payment gateway page
  const handlePay = () => {
    const err = validate();
    if (err) { showToast(err, 'danger'); return; }
    const result = createReservation(buildPayload(), { paid: false });
    if (!result) return;
    navigate('/checkout', {
      state: {
        amount: total,
        title: `رزرو ${typeLabel} • ${parking.name}`,
        kind: 'reservation',
        reservationId: result.id,
        redirect: '/reservations',
      },
    });
  };

  return (
    <div className="screen-pad reserve fade-in">
      <AppBar title="رزرو" />

      <button className="map-select-btn" onClick={() => navigate('/')}>
        <Icon name="pin" size={18} />
        انتخاب پارکینگ روی نقشه
      </button>

      {/* parking info */}
      <div className="card rp-card">
        <div className="rp-card-head">
          <div className="rp-logo">P</div>
          <div className="grow">
            <div className="rp-name">
              {parking.name}
              <Icon name="star" size={16} className="rp-star" />
            </div>
            <div className="rp-addr">
              <Icon name="pin" size={13} />
              {parking.address}
            </div>
          </div>
          <div className="rp-cap">
            <span className={`badge ${full ? 'badge-danger' : 'badge-navy'}`} style={{ marginBottom: 6 }}>
              {full ? 'تکمیل' : 'ظرفیت مناسب'}
            </span>
            <div className="rp-cap-free">{fa(parking.freeSpots)} جای خالی</div>
            <div className="rp-cap-total">از {fa(parking.totalCapacity)} جای پارک</div>
          </div>
        </div>

        <div className="rp-meta">
          <div className="rp-meta-item">
            <div className="rmi-ic"><Icon name="car" size={18} /></div>
            <div className="rmi-label">نوع پارکینگ</div>
            <div className="rmi-value">{parking.type}</div>
          </div>
          <div className="rp-meta-divider" />
          <div className="rp-meta-item">
            <div className="rmi-ic"><Icon name="clock" size={18} /></div>
            <div className="rmi-label">ساعات کاری</div>
            <div className="rmi-value">{parking.workingHours}</div>
          </div>
          <div className="rp-meta-divider" />
          <div className="rp-meta-item">
            <div className="rmi-ic"><Icon name="tag" size={18} /></div>
            <div className="rmi-label">نرخ ساعتی</div>
            <div className="rmi-value">{fa(parking.hourlyRate.toLocaleString('en-US'))} ت</div>
          </div>
          <div className="rp-meta-divider" />
          <div className="rp-meta-item">
            <div className="rmi-ic"><Icon name="pin" size={18} /></div>
            <div className="rmi-label">فاصله تا شما</div>
            <div className="rmi-value">{fa(parking.distanceKm)} کیلومتر</div>
          </div>
        </div>

        <button className="gmaps-btn" onClick={() => showToast('باز کردن مسیر در نقشه', 'info')}>
          <Icon name="send" size={16} />
          باز کردن Google Maps
        </button>
        <div className="gmaps-dist">
          <Icon name="car" size={16} />
          <span className="dash" />
          <span>{fa(3)} دقیقه ({fa(parking.distanceKm)} کیلومتر) تا پارکینگ</span>
        </div>
      </div>

      {/* reservation type */}
      <div className="segment mt-16">
        {RES_TYPES.map((t) => (
          <button
            key={t.key}
            className={`seg ${resType === t.key ? 'active' : ''}`}
            onClick={() => setResType(t.key)}
          >
            <Icon name={t.icon} size={22} />
            <span className="seg-t">{t.title}</span>
            <span className="seg-s">{t.sub}</span>
          </button>
        ))}
      </div>

      {/* ===== config: vehicle (always) ===== */}
      <div className="card card-pad mt-12">
        <div className="field" style={{ marginBottom: 14 }}>
          <label><Icon name="car" size={14} /> انتخاب خودرو</label>
          <select className="select" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.title} ({fa(v.plate.p1)} {v.plate.letter} {fa(v.plate.p2)})
              </option>
            ))}
          </select>
        </div>

        {/* ===== SHORT ===== */}
        {resType === 'short' && (
          <div className="row gap-12" style={{ alignItems: 'flex-start' }}>
            <div className="field grow" style={{ marginBottom: 0 }}>
              <label><Icon name="clock" size={14} /> زمان ورود</label>
              <select className="select" value={entry} onChange={(e) => setEntry(e.target.value)}>
                {TIMES.map((t) => <option key={t} value={t}>امروز، {t}</option>)}
              </select>
            </div>
            <div className="field grow" style={{ marginBottom: 0 }}>
              <label><Icon name="clock" size={14} /> مدت زمان</label>
              <div className="stepper">
                <button onClick={() => setDuration((d) => Math.max(1, d - 1))} aria-label="کاهش"><Icon name="minus" size={18} strokeWidth={2.4} /></button>
                <span className="step-val">{fa(duration)} ساعت</span>
                <button onClick={() => setDuration((d) => Math.min(24, d + 1))} aria-label="افزایش"><Icon name="plus" size={18} strokeWidth={2.4} /></button>
              </div>
            </div>
          </div>
        )}

        {/* ===== RECURRING ===== */}
        {resType === 'recurring' && (
          <>
            <div className="field" style={{ marginBottom: 14 }}>
              <label><Icon name="calendar" size={14} /> روزهای تکرار در هفته</label>
              <div className="weekday-chips">
                {WEEKDAYS.map((w) => (
                  <button
                    key={w.key}
                    className={`weekday-chip ${recDays.includes(w.key) ? 'on' : ''}`}
                    onClick={() => toggleDay(w.key)}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="row gap-12" style={{ alignItems: 'flex-start' }}>
              <div className="field grow" style={{ marginBottom: 0 }}>
                <label><Icon name="clock" size={14} /> از ساعت</label>
                <select className="select" value={recStart} onChange={(e) => setRecStart(e.target.value)}>
                  {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="field grow" style={{ marginBottom: 0 }}>
                <label><Icon name="clock" size={14} /> تا ساعت</label>
                <select className="select" value={recEnd} onChange={(e) => setRecEnd(e.target.value)}>
                  {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="info-banner mt-12">
              <Icon name="info" size={16} />
              <span>
                رزرو به‌صورت خودکار در روزهای انتخاب‌شده، هر هفته از ساعت {recStart} تا {recEnd} ({fa(hoursPerDay)} ساعت) انجام می‌شود.
              </span>
            </div>
          </>
        )}

        {/* ===== LONG ===== */}
        {resType === 'long' && (
          <>
            <div className="field" style={{ marginBottom: 14 }}>
              <label><Icon name="layers" size={14} /> مدت رزرو (روز)</label>
              <div className="stepper">
                <button onClick={() => setLongDays((d) => Math.max(1, d - 1))} aria-label="کاهش"><Icon name="minus" size={18} strokeWidth={2.4} /></button>
                <span className="step-val">{fa(longDays)} روز</span>
                <button onClick={() => setLongDays((d) => Math.min(365, d + 1))} aria-label="افزایش"><Icon name="plus" size={18} strokeWidth={2.4} /></button>
              </div>
            </div>
            <div className="row gap-8 wrap" style={{ marginBottom: 4 }}>
              {[7, 30, 90, 180, 365].map((d) => (
                <button key={d} className={`weekday-chip ${longDays === d ? 'on' : ''}`} style={{ flex: '0 0 auto', minWidth: 54 }} onClick={() => setLongDays(d)}>
                  {d === 7 ? 'یک هفته' : d === 30 ? 'یک ماه' : d === 90 ? '۳ ماه' : d === 180 ? '۶ ماه' : 'یک سال'}
                </button>
              ))}
            </div>
            <div className="info-banner mt-12">
              <Icon name="info" size={16} />
              <span>نرخ روزانه این پارکینگ {fa(dRate.toLocaleString('en-US'))} تومان است. مدت قابل انتخاب: ۱ تا ۳۶۵ روز.</span>
            </div>
          </>
        )}

        {/* live cost */}
        <div className="cost-box mt-12" style={{ justifyContent: 'space-between' }}>
          <div className="row gap-6 center text-muted text-sm"><Icon name="wallet" size={15} /> برآورد هزینه</div>
          <div style={{ textAlign: 'left' }}>
            <div className="cb-value">{toman(total)}</div>
            <div className="cb-formula">
              {resType === 'short' && `${fa(parking.hourlyRate.toLocaleString('en-US'))} × ${fa(duration)} ساعت`}
              {resType === 'recurring' && `${fa(hoursPerDay)} ساعت × ${fa(recDays.length)} روز در هفته`}
              {resType === 'long' && `${fa(dRate.toLocaleString('en-US'))} × ${fa(longDays)} روز`}
            </div>
          </div>
        </div>
      </div>

      {/* registered vehicles */}
      <div className="section-title"><Icon name="car" size={18} className="st-icon" /> خودروهای ثبت‌شده</div>
      <div className="card card-pad">
        {vehicles.map((v) => (
          <button key={v.id} className="veh-row" onClick={() => setVehicleId(v.id)}>
            <span className={`radio ${vehicleId === v.id ? 'on' : ''}`} />
            <div className="grow">
              <div className="vr-title">
                {v.title}
                {v.isDefault && <span className="badge badge-primary text-xs">پیش‌فرض</span>}
              </div>
              <div className="vr-model">{v.model}</div>
            </div>
            <Plate plate={v.plate} size="sm" />
          </button>
        ))}
        <button className="add-vehicle-btn" onClick={() => navigate('/vehicles')}>
          <Icon name="plus" size={16} strokeWidth={2.2} /> افزودن خودروی جدید
        </button>
      </div>

      {/* summary */}
      <div className="section-title"><Icon name="doc" size={18} className="st-icon" /> خلاصه رزرو</div>
      <div className="card card-pad">
        <div className="summary-row">
          <span className="sr-label"><Icon name="pin" size={15} /> پارکینگ</span>
          <span className="sr-value">{parking.name}</span>
        </div>
        <div className="summary-row">
          <span className="sr-label"><Icon name="calendar" size={15} /> نوع رزرو</span>
          <span className="sr-value">{typeLabel}</span>
        </div>
        <div className="summary-row">
          <span className="sr-label"><Icon name="car" size={15} /> خودرو</span>
          <span className="sr-value">{vehicle.title} ({fa(vehicle.plate.p1)} {vehicle.plate.letter} {fa(vehicle.plate.p2)})</span>
        </div>
        {resType === 'short' && (
          <>
            <div className="summary-row"><span className="sr-label"><Icon name="clock" size={15} /> زمان ورود</span><span className="sr-value">امروز، {entry}</span></div>
            <div className="summary-row"><span className="sr-label"><Icon name="clock" size={15} /> مدت زمان</span><span className="sr-value">{fa(duration)} ساعت</span></div>
          </>
        )}
        {resType === 'recurring' && (
          <>
            <div className="summary-row"><span className="sr-label"><Icon name="calendar" size={15} /> روزها</span><span className="sr-value">{WEEKDAYS.filter((w) => recDays.includes(w.key)).map((w) => w.label).join('، ') || '—'}</span></div>
            <div className="summary-row"><span className="sr-label"><Icon name="clock" size={15} /> بازه ساعت</span><span className="sr-value">{recStart} تا {recEnd}</span></div>
          </>
        )}
        {resType === 'long' && (
          <>
            <div className="summary-row"><span className="sr-label"><Icon name="layers" size={15} /> مدت</span><span className="sr-value">{fa(longDays)} روز</span></div>
            <div className="summary-row"><span className="sr-label"><Icon name="calendar" size={15} /> شروع</span><span className="sr-value">امروز</span></div>
          </>
        )}
        <div className="summary-row">
          <span className="sr-label"><Icon name="wallet" size={15} /> هزینه پارکینگ</span>
          <span className="sr-value">{toman(parkingCost)}</span>
        </div>
        <div className="summary-row">
          <span className="sr-label"><Icon name="wallet" size={15} /> کارمزد خدمات</span>
          <span className="sr-value">{toman(SERVICE_FEE)}</span>
        </div>
        <div className="summary-total">
          <span className="st-label">مبلغ نهایی</span>
          <span className="st-value">{toman(total)}</span>
        </div>
      </div>

      {full && (
        <div className="info-banner mt-12" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
          <Icon name="alert" size={16} />
          <span>ظرفیت این پارکینگ تکمیل است. لطفاً پارکینگ دیگری انتخاب کنید.</span>
        </div>
      )}

      {/* actions */}
      <div className="reserve-actions">
        <button className="btn btn-primary" disabled={full} onClick={() => { const e = validate(); if (e) { showToast(e, 'danger'); return; } setConfirmOpen(true); }}>
          رزرو کن (بدون پرداخت)
        </button>
        <button className="btn btn-outline" disabled={full} onClick={handlePay}>ادامه به پرداخت</button>
        <button className="btn btn-danger-outline" onClick={() => navigate(-1)}>لغو رزرو</button>
      </div>

      {/* confirm sheet */}
      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>تأیید رزرو</h3>
        <p className="text-muted text-sm" style={{ marginTop: 0 }}>
          رزرو {typeLabel} در {parking.name} برای خودرو {vehicle.title} ثبت شود؟ مبلغ به بدهی شما اضافه می‌شود و بعداً قابل پرداخت است.
        </p>
        <div className="card card-pad" style={{ background: 'var(--surface-2)', boxShadow: 'none', margin: '12px 0' }}>
          <div className="summary-total" style={{ border: 'none', margin: 0, padding: 0 }}>
            <span className="st-label">مبلغ رزرو</span>
            <span className="st-value">{toman(total)}</span>
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleReserve}>تأیید و ثبت رزرو</button>
        <button className="btn btn-ghost mt-8" onClick={() => setConfirmOpen(false)}>انصراف</button>
      </Modal>
    </div>
  );
}
