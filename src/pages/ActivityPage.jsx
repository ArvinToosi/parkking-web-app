import { activities } from '../data/mock';
import AppBar from '../components/AppBar';
import Icon from '../components/Icon';

export default function ActivityPage() {
  return (
    <div className="screen-pad fade-in">
      <AppBar title="تاریخچه فعالیت‌ها" />

      <div className="card card-pad">
        <div style={{ position: 'relative' }}>
          {activities.map((a, i) => (
            <div className="list-row" key={a.id} style={{ alignItems: 'flex-start' }}>
              <span className="lr-icon" style={{ background: `var(--${a.tone}-soft)`, color: `var(--${a.tone})`, borderRadius: '50%' }}>
                <Icon name={a.icon} size={20} />
              </span>
              <div className="lr-body">
                <div className="lr-title">{a.title}</div>
                <div className="lr-sub">{a.sub}</div>
              </div>
              <span className="text-xs text-muted" style={{ flex: '0 0 auto' }}>{a.time}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-muted mt-16" style={{ textAlign: 'center' }}>
        فعالیت‌های ۳۰ روز گذشته نمایش داده می‌شود
      </p>
    </div>
  );
}
