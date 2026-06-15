import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa, STATUS_LABELS } from '../data/mock';
import AppBar from '../components/AppBar';
import Icon from '../components/Icon';

export default function FavoritesPage() {
  const navigate = useNavigate();
  const { parkings, toggleFavorite, showToast } = useApp();
  const favs = parkings.filter((p) => p.favorite);

  return (
    <div className="screen-pad fade-in">
      <AppBar title="پارکینگ‌های محبوب" />

      {favs.length === 0 ? (
        <div className="empty">
          <div className="em-ic"><Icon name="star" size={34} /></div>
          <div className="fw-700" style={{ color: 'var(--ink)' }}>لیست علاقه‌مندی خالی است</div>
          <div className="text-sm mt-8">پارکینگ‌های موردعلاقه‌تان را با ستاره علامت بزنید.</div>
        </div>
      ) : (
        favs.map((p) => {
          const st = STATUS_LABELS[p.status];
          return (
            <div className="card card-pad mb-8" key={p.id} style={{ marginBottom: 12 }}>
              <div className="row between" style={{ alignItems: 'flex-start' }}>
                <div className="row gap-12" style={{ alignItems: 'flex-start' }}>
                  <div className="lr-icon"><Icon name="parking" size={22} /></div>
                  <div>
                    <div className="fw-700" style={{ fontSize: 14.5 }}>{p.name}</div>
                    <div className="text-sm text-muted" style={{ marginTop: 2 }}>{p.address}</div>
                    <div className="row gap-8 mt-8">
                      <span className={`badge badge-${st.tone}`}>{st.label}</span>
                      <span className="text-xs text-muted">{fa(p.freeSpots)} جای خالی • {fa(p.distanceKm)} کیلومتر</span>
                    </div>
                  </div>
                </div>
                <button className="hs-fav on" style={{ width: 38, height: 38, borderRadius: 12 }} onClick={() => { toggleFavorite(p.id); showToast('از علاقه‌مندی‌ها حذف شد'); }}>
                  <Icon name="starFill" size={18} />
                </button>
              </div>
              <button className="btn btn-ghost btn-sm mt-12" style={{ width: '100%' }} disabled={p.status === 'closed'} onClick={() => navigate(`/reserve/${p.id}`)}>
                رزرو این پارکینگ
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}
