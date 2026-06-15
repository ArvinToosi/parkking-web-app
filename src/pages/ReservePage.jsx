import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa, toman } from '../data/mock';
import AppBar from '../components/AppBar';
import Plate from '../components/Plate';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import './ReservePage.css';

const RES_TYPES = [
  { key: 'short', icon: 'calendar', title: 'رزرو کوتاه‌مدت', sub: 'ساعتی / روزانه' },
  { key: 'recurring', icon: 'refresh', title: 'رزرو تکرارشونده', sub: 'هفتگی / ماهانه' },
  { key: 'long', icon: 'layers', title: 'رزرو بلندمدت', sub: 'روزها / ماه‌ها' },
];

const SERVICE_FEE = 5000;

export default function ReservePage() {
  const { parkingId } = useParams();
  const navigate = useNavigate();
  const { parkings, vehicles, addReservation, showToast } = useApp();

  const parking = parkings.find((p) => p.id === parkingId) || parkings[1];

  const [resType, setResType] = useState('short');
  const [vehicleId, setVehicleId] = useState(vehicles.find((v) => v.isDefault)?.id || vehicles[0].id);
  const [duration, setDuration] = useState(3);
  const [entry, setEntry] = useState('۱۰:۰۰');
  const [confirmOpen, setConfirmOpen] = useState(false);

  const vehicle = vehicles.find((v) => v.id === vehicleId);

  const { parkingCost, total } = useMemo(() => {
    const base = parking.hourlyRate * duration;
    return { parkingCost: base, total: base + SERVICE_FEE };
  }, [parking.hourlyRate, duration]);

  const typeLabel = RES_TYPES.find((t) => t.key === resType).title.replace('رزرو ', '');

  const handleReserve = () => {
    const code = addReservation({
      parkingId: parking.id,
      parkingName: parking.name,
      vehicleId,
      type: resType,
      typeLabel,
      status: 'active',
      date: 'امروز',
      startTime: entry,
      durationHours: duration,
      spot: 'B-۰' + fa(Math.floor(1 + Math.random() * 8)),
      amount: total,
      code: 'AQ' + Math.floor(1000 + Math.random() * 8999),
    });
    setConfirmOpen(false);
    showToast('رزرو با موفقیت ثبت شد ✓');
    setTimeout(() => navigate('/reservations'), 700);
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
            <span className="badge badge-navy" style={{ marginBottom: 6 }}>ظرفیت مناسب</span>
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
            <div className="rmi-value">{fa(parking.hourlyRate.toLocaleString('en-US'))} تومان</div>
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

      {/* vehicle + time + duration */}
      <div className="card card-pad mt-12">
        <div className="row gap-12" style={{ alignItems: 'flex-start' }}>
          <div className="field grow" style={{ marginBottom: 0 }}>
            <label><Icon name="clock" size={14} /> زمان ورود</label>
            <select className="select" value={entry} onChange={(e) => setEntry(e.target.value)}>
              {['۰۸:۰۰', '۰۹:۰۰', '۱۰:۰۰', '۱۱:۰۰', '۱۲:۰۰', '۱۴:۰۰', '۱۶:۰۰', '۱۸:۰۰'].map((t) => (
                <option key={t} value={t}>امروز، {t}</option>
              ))}
            </select>
          </div>
          <div className="field grow" style={{ marginBottom: 0 }}>
            <label><Icon name="car" size={14} /> انتخاب خودرو</label>
            <select className="select" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.title} ({fa(v.plate.p1)} {v.plate.letter} {fa(v.plate.p2)})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="row gap-12 mt-12" style={{ alignItems: 'flex-start' }}>
          <div className="field grow" style={{ marginBottom: 0 }}>
            <label><Icon name="clock" size={14} /> مدت زمان تقریبی</label>
            <div className="stepper">
              <button onClick={() => setDuration((d) => Math.max(1, d - 1))} aria-label="کاهش">
                <Icon name="minus" size={18} strokeWidth={2.4} />
              </button>
              <span className="step-val">{fa(duration)} ساعت</span>
              <button onClick={() => setDuration((d) => Math.min(24, d + 1))} aria-label="افزایش">
                <Icon name="plus" size={18} strokeWidth={2.4} />
              </button>
            </div>
          </div>
          <div className="field grow" style={{ marginBottom: 0 }}>
            <label><Icon name="wallet" size={14} /> برآورد هزینه</label>
            <div className="cost-box" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2, paddingTop: 6 }}>
              <span className="cb-value">{toman(total)}</span>
              <span className="cb-formula">
                {fa(parking.hourlyRate.toLocaleString('en-US'))} تومان × {fa(duration)} ساعت
              </span>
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
        <div className="summary-row">
          <span className="sr-label"><Icon name="clock" size={15} /> زمان ورود</span>
          <span className="sr-value">امروز، {entry}</span>
        </div>
        <div className="summary-row">
          <span className="sr-label"><Icon name="clock" size={15} /> مدت زمان</span>
          <span className="sr-value">{fa(duration)} ساعت</span>
        </div>
        <div className="summary-row">
          <span className="sr-label"><Icon name="wallet" size={15} /> هزینه پارکینگ</span>
          <span className="sr-value">{toman(parkingCost)}</span>
        </div>
        <div className="summary-row">
          <span className="sr-label"><Icon name="wallet" size={15} /> کارمزد خدمات</span>
          <span className="sr-value">{toman(SERVICE_FEE)}</span>
        </div>
        <div className="summary-total">
          <span className="st-label">مبلغ نهایی قابل پرداخت</span>
          <span className="st-value">{toman(total)}</span>
        </div>
      </div>

      {/* actions */}
      <div className="reserve-actions">
        <button className="btn btn-primary" onClick={() => setConfirmOpen(true)}>رزرو کن</button>
        <button className="btn btn-outline" onClick={() => { handleReserve(); }}>ادامه به پرداخت</button>
        <button className="btn btn-danger-outline" onClick={() => navigate(-1)}>لغو رزرو</button>
      </div>

      {/* confirm sheet */}
      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>تأیید رزرو</h3>
        <p className="text-muted text-sm" style={{ marginTop: 0 }}>
          رزرو {typeLabel} در {parking.name} برای خودرو {vehicle.title} ثبت شود؟
        </p>
        <div className="card card-pad" style={{ background: 'var(--surface-2)', boxShadow: 'none', margin: '12px 0' }}>
          <div className="summary-total" style={{ border: 'none', margin: 0, padding: 0 }}>
            <span className="st-label">مبلغ قابل پرداخت</span>
            <span className="st-value">{toman(total)}</span>
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleReserve}>تأیید و ثبت رزرو</button>
        <button className="btn btn-ghost mt-8" onClick={() => setConfirmOpen(false)}>انصراف</button>
      </Modal>
    </div>
  );
}
