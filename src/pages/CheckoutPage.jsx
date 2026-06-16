import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa, toman } from '../data/mock';
import Icon from '../components/Icon';
import './Checkout.css';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cards, payAllDebts, payReservation, showToast } = useApp();

  // payment intent is passed via navigation state
  const intent = location.state || { amount: 0, title: 'پرداخت', kind: 'generic' };
  const [cardId, setCardId] = useState(cards.find((c) => c.isDefault)?.id || cards[0]?.id);
  const [pin, setPin] = useState('');
  const [cvv, setCvv] = useState('');
  const [phase, setPhase] = useState('form'); // form | processing | success

  const pay = () => {
    if (!cardId) { showToast('یک کارت بانکی انتخاب کنید', 'danger'); return; }
    if (pin.length < 4 || cvv.length < 3) { showToast('رمز دوم و CVV2 را کامل وارد کنید', 'danger'); return; }
    setPhase('processing');
    setTimeout(() => {
      // apply the payment result to the store
      if (intent.kind === 'debt') payAllDebts();
      else if (intent.kind === 'reservation' && intent.reservationId) payReservation(intent.reservationId);
      setPhase('success');
      setTimeout(() => {
        showToast('پرداخت با موفقیت انجام شد ✓');
        navigate(intent.redirect || '/reservations', { replace: true });
      }, 1600);
    }, 1400);
  };

  if (phase === 'success') {
    return (
      <div className="checkout">
        <div className="co-success fade-in">
          <div className="cs-ic"><Icon name="checkCircle" size={52} /></div>
          <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>پرداخت موفق</h2>
          <p className="text-muted text-sm" style={{ marginTop: 0 }}>
            مبلغ {toman(intent.amount)} با موفقیت پرداخت شد.
          </p>
          <div className="co-amount" style={{ marginTop: 18, textAlign: 'right' }}>
            <div className="row between"><span className="text-muted text-sm">شماره پیگیری</span><span className="fw-700 ltr">{fa('۸۲۳۴۵۶۷۱')}</span></div>
            <div className="divider" />
            <div className="row between"><span className="text-muted text-sm">بابت</span><span className="fw-700">{intent.title}</span></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout fade-in">
        <div className="co-gateway-head">
          <div className="cg-lock"><Icon name="lock" size={22} /></div>
          <div className="grow">
            <div className="cg-title">درگاه پرداخت امن</div>
            <div className="cg-sub">پرداخت الکترونیک پارک کینگ • شاپرک</div>
          </div>
          <Icon name="shield" size={26} style={{ opacity: 0.85 }} />
        </div>

        <div className="co-body">
          <div className="co-amount">
            <div className="ca-label">مبلغ قابل پرداخت</div>
            <div className="ca-value">{toman(intent.amount)}</div>
            <div className="ca-for">بابت: {intent.title}</div>
          </div>

          <div className="section-title" style={{ marginTop: 8 }}>
            <Icon name="creditCard" size={18} className="st-icon" /> انتخاب کارت
          </div>

          {cards.map((c) => (
            <button key={c.id} className={`co-card-pick ${cardId === c.id ? 'on' : ''}`} onClick={() => setCardId(c.id)}>
              <span className={`co-radio ${cardId === c.id ? 'on' : ''}`} />
              <div className="grow">
                <div className="ccp-bank">{c.bank}</div>
                <div className="ccp-num ltr">•••• •••• •••• {c.last4}</div>
              </div>
              <span className="co-card-chip" style={{ background: c.color }}><Icon name="creditCard" size={16} /></span>
            </button>
          ))}

          <div className="row gap-12 mt-12">
            <div className="field grow" style={{ marginBottom: 0 }}>
              <label>رمز دوم (پویا)</label>
              <input className="input ltr" style={{ textAlign: 'center', letterSpacing: 3 }} type="password" inputMode="numeric" maxLength={8} placeholder="••••••" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
            </div>
            <div className="field" style={{ marginBottom: 0, flex: '0 0 110px' }}>
              <label>CVV2</label>
              <input className="input ltr" style={{ textAlign: 'center', letterSpacing: 3 }} type="password" inputMode="numeric" maxLength={4} placeholder="•••" value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))} />
            </div>
          </div>

          <button className="btn btn-primary mt-16" onClick={pay} disabled={phase === 'processing'}>
            {phase === 'processing'
              ? <><span className="co-spinner" /> در حال پردازش...</>
              : <><Icon name="lock" size={17} /> پرداخت {toman(intent.amount)}</>}
          </button>
          <button className="btn btn-ghost mt-8" onClick={() => navigate(-1)} disabled={phase === 'processing'}>
            انصراف و بازگشت
          </button>

          <div className="co-secure-note">
            <Icon name="shield" size={14} /> این یک درگاه پرداخت شبیه‌سازی‌شده برای دمو است
          </div>
        </div>
      </div>
  );
}
