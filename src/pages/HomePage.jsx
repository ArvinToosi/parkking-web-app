import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { fa, STATUS_LABELS } from '../data/mock';
import ParkingMap from '../components/ParkingMap';
import Plate from '../components/Plate';
import Icon from '../components/Icon';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const { parkings, vehicles, toggleFavorite, showToast } = useApp();
  const defaultVehicle = vehicles.find((v) => v.isDefault) || vehicles[0];

  const selectable = parkings.filter((p) => p.pin);
  const [selectedId, setSelectedId] = useState('p1');
  const [focus, setFocus] = useState(null);
  const [query, setQuery] = useState('');
  const selected = parkings.find((p) => p.id === selectedId) || selectable[0];
  const st = STATUS_LABELS[selected.status];

  const q = query.trim();
  const results = q
    ? parkings.filter((p) => p.name.includes(q) || p.address.includes(q))
    : [];

  const pickResult = (p) => {
    setSelectedId(p.id);
    setFocus({ id: p.id, at: Date.now() }); // re-centers the map on the pin
    setQuery('');
  };

  return (
    <div className="home fade-in">
      {/* floating vehicle chip */}
      <div className="home-vehicle-chip">
        <div className="hvc-icon">
          <Icon name="car" size={28} />
        </div>
        <div className="hvc-info">
          <div className="hvc-title">ماشین من</div>
          <div className="hvc-model">{defaultVehicle.model}</div>
        </div>
        <Plate plate={defaultVehicle.plate} />
      </div>

      {/* parking search */}
      <div className="home-search">
        <div className="hsearch-bar">
          <Icon name="search" size={18} />
          <input
            placeholder="جستجوی پارکینگ در اهواز... (نام یا آدرس)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {q && (
            <button className="hsearch-clear" onClick={() => setQuery('')} aria-label="پاک کردن">
              ✕
            </button>
          )}
        </div>
        {q && (
          <div className="hsearch-results">
            {results.length === 0 && <div className="hsr-empty">پارکینگی با این مشخصات پیدا نشد</div>}
            {results.map((p) => {
              const rst = STATUS_LABELS[p.status];
              return (
                <button className="hsr-row" key={p.id} onClick={() => pickResult(p)}>
                  <span className="hsr-ic"><Icon name="parking" size={18} /></span>
                  <span className="hsr-body">
                    <span className="hsr-name">{p.name}</span>
                    <span className="hsr-addr">{p.address}</span>
                  </span>
                  <span className={`badge badge-${rst.tone}`}>
                    {p.status === 'closed' ? rst.label : `${fa(p.freeSpots)} خالی`}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* map */}
      <div className="home-map">
        <ParkingMap parkings={selectable} selectedId={selectedId} onSelect={setSelectedId} focus={focus} />
      </div>

      {/* bottom sheet card */}
      <div className="home-sheet pop-in" key={selected.id}>
        <div className="sheet-handle" />
        <div className="hs-head">
          <div className="hs-logo">
            <Icon name="parking" size={26} />
          </div>
          <div className="grow">
            <div className="hs-name">{selected.name}</div>
            <div className="hs-addr">{selected.address}</div>
          </div>
          <button
            className={`hs-fav ${selected.favorite ? 'on' : ''}`}
            onClick={() => {
              toggleFavorite(selected.id);
              showToast(selected.favorite ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد');
            }}
            aria-label="علاقه‌مندی"
          >
            <Icon name={selected.favorite ? 'starFill' : 'star'} size={22} />
          </button>
        </div>

        <div className="hs-stats">
          <div className="hs-stat">
            <div className="hss-label">ظرفیت کل</div>
            <div className="hss-value">
              <Icon name="parking" size={16} /> {fa(selected.totalCapacity)} جای پارک
            </div>
          </div>
          <div className="hs-divider" />
          <div className="hs-stat">
            <div className="hss-label">وضعیت پارکینگ</div>
            <div className={`hss-value text-${st.tone}`}>
              <Icon name="users" size={16} /> {st.label}
            </div>
          </div>
          <div className="hs-divider" />
          <div className="hs-stat">
            <div className="hss-label">ظرفیت خالی</div>
            <div className={`hss-value ${selected.freeSpots ? 'text-primary' : 'text-danger'}`}>
              <Icon name="car" size={16} /> {fa(selected.freeSpots)} جای خالی
            </div>
          </div>
        </div>

        <button
          className="btn btn-primary"
          disabled={selected.status === 'closed'}
          onClick={() => navigate(`/reserve/${selected.id}`)}
        >
          {selected.status === 'closed' ? 'ظرفیت تکمیل است' : 'رزرو کنید'}
        </button>
      </div>
    </div>
  );
}
