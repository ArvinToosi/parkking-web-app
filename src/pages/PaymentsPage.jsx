import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa, toman } from '../data/mock';
import AppBar from '../components/AppBar';
import Icon from '../components/Icon';
import Modal from '../components/Modal';

const META = {
  debt: { tone: 'danger', icon: 'wallet', label: 'بدهی', sign: '−' },
  payment: { tone: 'success', icon: 'check', label: 'پرداخت‌شده', sign: '−' },
  refund: { tone: 'primary', icon: 'refresh', label: 'استرداد', sign: '+' },
};

export default function PaymentsPage() {
  const navigate = useNavigate();
  const { debt, transactions, cards, addCard, removeCard, showToast } = useApp();
  const [cardOpen, setCardOpen] = useState(false);
  const [form, setForm] = useState({ bank: '', number: '' });

  const submitCard = () => {
    const digits = form.number.replace(/\D/g, '');
    if (!form.bank.trim() || digits.length < 4) {
      showToast('نام بانک و شماره کارت را کامل وارد کنید', 'danger');
      return;
    }
    const colors = ['#e11d48', '#0ea5e9', '#16a34a', '#f59e0b', '#8b5cf6'];
    addCard({ bank: form.bank.trim(), last4: fa(digits.slice(-4)), color: colors[cards.length % colors.length] });
    setForm({ bank: '', number: '' });
    setCardOpen(false);
    showToast('کارت بانکی با موفقیت اضافه شد ✓');
  };

  const goPayDebt = () => {
    if (debt <= 0) return;
    navigate('/checkout', {
      state: { amount: debt, title: 'تسویه بدهی پارکینگ', kind: 'debt', redirect: '/payments' },
    });
  };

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
            <button className="btn" style={{ background: '#fff', color: 'var(--primary)', marginTop: 16 }} onClick={goPayDebt}>
              <Icon name="lock" size={16} /> پرداخت بدهی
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
        {cards.map((c) => (
          <div className="list-row" key={c.id}>
            <span className="lr-icon" style={{ background: c.color + '22', color: c.color }}><Icon name="creditCard" size={20} /></span>
            <div className="lr-body">
              <div className="lr-title">{c.bank}</div>
              <div className="lr-sub ltr" style={{ textAlign: 'right' }}>•••• •••• •••• {c.last4}</div>
            </div>
            {c.isDefault && <span className="badge badge-success">پیش‌فرض</span>}
            {cards.length > 1 && (
              <button className="appbar-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => { removeCard(c.id); showToast('کارت حذف شد', 'danger'); }} aria-label="حذف کارت">
                <Icon name="trash" size={17} />
              </button>
            )}
          </div>
        ))}
        <button className="add-vehicle-btn" onClick={() => setCardOpen(true)}>
          <Icon name="plus" size={16} strokeWidth={2.2} /> افزودن کارت بانکی
        </button>
      </div>

      {/* transactions */}
      <div className="section-title"><Icon name="list" size={18} className="st-icon" /> تاریخچه تراکنش‌ها</div>
      <div className="card card-pad">
        {transactions.length === 0 ? (
          <div className="text-muted text-sm" style={{ textAlign: 'center', padding: 16 }}>تراکنشی ثبت نشده است.</div>
        ) : transactions.map((p) => {
          const m = META[p.type] || META.payment;
          const isUnpaid = p.type === 'debt' && p.status === 'unpaid';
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
                <div className={`text-xs ${isUnpaid ? 'text-danger' : 'text-muted'}`}>{isUnpaid ? 'پرداخت‌نشده' : m.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* add card modal */}
      <Modal open={cardOpen} onClose={() => setCardOpen(false)}>
        <h3 style={{ margin: '0 0 14px', fontSize: 18 }}>افزودن کارت بانکی</h3>
        <div className="field">
          <label>نام بانک</label>
          <input className="input" placeholder="مثلاً بانک ملی" value={form.bank} onChange={(e) => setForm({ ...form, bank: e.target.value })} />
        </div>
        <div className="field">
          <label>شماره کارت</label>
          <input className="input ltr" style={{ textAlign: 'center', letterSpacing: 2 }} inputMode="numeric" maxLength={19} placeholder="xxxx xxxx xxxx xxxx" value={form.number}
            onChange={(e) => {
              const d = e.target.value.replace(/\D/g, '').slice(0, 16);
              setForm({ ...form, number: d.replace(/(.{4})/g, '$1 ').trim() });
            }} />
        </div>
        <button className="btn btn-primary mt-8" onClick={submitCard}>
          <Icon name="plus" size={17} strokeWidth={2.2} /> افزودن کارت
        </button>
        <button className="btn btn-ghost mt-8" onClick={() => setCardOpen(false)}>انصراف</button>
      </Modal>
    </div>
  );
}
