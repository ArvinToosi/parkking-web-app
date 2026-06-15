import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { fa, toman, payments as paymentData } from '../data/mock';
import AppBar from '../components/AppBar';
import Icon from '../components/Icon';
import Modal from '../components/Modal';

const META = {
  debt: { tone: 'danger', icon: 'wallet', label: 'بدهی', sign: '−' },
  payment: { tone: 'success', icon: 'check', label: 'پرداخت‌شده', sign: '−' },
  refund: { tone: 'primary', icon: 'refresh', label: 'استرداد', sign: '+' },
};

export default function PaymentsPage() {
  const { user, showToast } = useApp();
  const [payOpen, setPayOpen] = useState(false);
  const [paid, setPaid] = useState(false);
  const debt = paid ? 0 : user.stats.debt;

  return (
    <div className="screen-pad fade-in">
      <AppBar title="پرداخت‌ها و بدهی‌ها" />

      {/* debt summary */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', color: '#fff', padding: '20px 18px' }}>
          <div className="row between center">
            <div>
              <div style={{ fontSize: 12.5, opacity: 0.85 }}>بدهی معوق کل</div>
              <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{fa(debt.toLocaleString('en-US'))} <span style={{ fontSize: 14, fontWeight: 600 }}>تومان</span></div>
            </div>
            <Icon name="wallet" size={42} style={{ opacity: 0.5 }} />
          </div>
          {debt > 0 ? (
            <button className="btn" style={{ background: '#fff', color: 'var(--primary)', marginTop: 16 }} onClick={() => setPayOpen(true)}>
              پرداخت بدهی
            </button>
          ) : (
            <div className="badge" style={{ background: 'rgba(255,255,255,.2)', color: '#fff', marginTop: 14 }}>
              <Icon name="check" size={14} strokeWidth={2.5} /> بدون بدهی
            </div>
          )}
        </div>
      </div>

      {/* methods */}
      <div className="section-title"><Icon name="creditCard" size={18} className="st-icon" /> روش‌های پرداخت</div>
      <div className="card card-pad">
        <button className="list-row" onClick={() => showToast('کارت بانکی', 'info')}>
          <span className="lr-icon"><Icon name="creditCard" size={20} /></span>
          <div className="lr-body">
            <div className="lr-title">کارت بانک ملت</div>
            <div className="lr-sub ltr" style={{ textAlign: 'right' }}>•••• •••• •••• ۶۰۳۷</div>
          </div>
          <span className="badge badge-success">فعال</span>
        </button>
        <button className="add-vehicle-btn" onClick={() => showToast('افزودن کارت جدید', 'info')}>
          <Icon name="plus" size={16} strokeWidth={2.2} /> افزودن کارت بانکی
        </button>
      </div>

      {/* transactions */}
      <div className="section-title"><Icon name="list" size={18} className="st-icon" /> تاریخچه تراکنش‌ها</div>
      <div className="card card-pad">
        {paymentData.map((p) => {
          const m = META[p.type];
          return (
            <div className="list-row" key={p.id}>
              <span className="lr-icon" style={{ background: `var(--${m.tone}-soft)`, color: `var(--${m.tone})` }}>
                <Icon name={m.icon} size={20} />
              </span>
              <div className="lr-body">
                <div className="lr-title">{p.title}</div>
                <div className="lr-sub">{p.sub} • {p.date}</div>
              </div>
              <div style={{ textAlign: 'left' }}>
                <div className={`fw-800 text-${m.tone}`} style={{ fontSize: 13.5 }}>
                  {m.sign}{fa(p.amount.toLocaleString('en-US'))}
                </div>
                <div className="text-xs text-muted">{m.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={payOpen} onClose={() => setPayOpen(false)}>
        <h3 style={{ margin: '0 0 4px', fontSize: 18 }}>پرداخت بدهی</h3>
        <p className="text-muted text-sm" style={{ marginTop: 0 }}>مبلغ از طریق درگاه بانکی پرداخت می‌شود.</p>
        <div className="card card-pad" style={{ background: 'var(--surface-2)', boxShadow: 'none', margin: '12px 0' }}>
          <div className="summary-total" style={{ border: 'none', margin: 0, padding: 0 }}>
            <span className="st-label">مبلغ قابل پرداخت</span>
            <span className="st-value">{toman(user.stats.debt)}</span>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => { setPaid(true); setPayOpen(false); showToast('پرداخت با موفقیت انجام شد ✓'); }}>
          انتقال به درگاه پرداخت
        </button>
        <button className="btn btn-ghost mt-8" onClick={() => setPayOpen(false)}>انصراف</button>
      </Modal>
    </div>
  );
}
