import { useState } from 'react';
import { useApp } from '../context/AppContext';
import AppBar from '../components/AppBar';
import Icon from '../components/Icon';

const FAQ = [
  { q: 'چطور جای پارک رزرو کنم؟', a: 'از صفحه خانه پارکینگ موردنظر را روی نقشه انتخاب کرده و دکمه «رزرو کنید» را بزنید. سپس نوع رزرو، خودرو و زمان را مشخص کنید.' },
  { q: 'آیا می‌توانم رزرو را تمدید کنم؟', a: 'بله، از صفحه «رزروهای من» روی رزرو فعال دکمه «تمدید» را بزنید و مدت دلخواه را انتخاب کنید.' },
  { q: 'شرایط استرداد وجه چیست؟', a: 'در صورت لغو رزرو پیش از زمان ورود، مبلغ مطابق قوانین استرداد به کیف پول شما بازگردانده می‌شود.' },
  { q: 'چطور خودرو جدید اضافه کنم؟', a: 'از بخش تنظیمات → مدیریت خودروها یا صفحه خودروهای ثبت‌شده، روی «افزودن خودروی جدید» بزنید.' },
];

const CONTACT = [
  { icon: 'headset', title: 'پشتیبانی آنلاین', sub: 'گفتگوی زنده با کارشناس', tone: 'primary' },
  { icon: 'phone', title: 'تماس تلفنی', sub: '۰۲۱-۹۱۰۰۲۰۳۰', tone: 'success' },
  { icon: 'mail', title: 'ایمیل پشتیبانی', sub: 'support@parkking.ir', tone: 'warning' },
  { icon: 'alert', title: 'گزارش مشکل', sub: 'ثبت تیکت جدید', tone: 'danger' },
];

export default function SupportPage() {
  const { showToast } = useApp();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="screen-pad fade-in">
      <AppBar title="پشتیبانی و راهنما" />

      <div className="stat-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {CONTACT.map((c) => (
          <button className="stat-card" key={c.title} style={{ padding: '16px 10px' }} onClick={() => showToast(c.title, 'info')}>
            <div className="sc-ic" style={{ color: `var(--${c.tone})` }}><Icon name={c.icon} size={24} /></div>
            <div className="fw-700" style={{ fontSize: 13 }}>{c.title}</div>
            <div className="text-xs text-muted" style={{ marginTop: 2 }}>{c.sub}</div>
          </button>
        ))}
      </div>

      <div className="section-title"><Icon name="info" size={18} className="st-icon" /> سوالات متداول</div>
      <div className="card card-pad">
        {FAQ.map((f, i) => (
          <div key={i} style={{ borderTop: i ? '1px solid var(--line)' : 'none' }}>
            <button className="row between center" style={{ width: '100%', padding: '14px 2px', textAlign: 'right', gap: 10 }} onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
              <span className="fw-700" style={{ fontSize: 13.5, flex: 1 }}>{f.q}</span>
              <Icon name="chevronDown" size={18} className="lr-chev" style={{ transform: openIdx === i ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
            </button>
            {openIdx === i && <p className="text-sm text-muted" style={{ margin: '0 0 14px', paddingRight: 2, lineHeight: 1.8 }}>{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
