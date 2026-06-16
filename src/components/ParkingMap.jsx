import { fa } from '../data/mock';
import './ParkingMap.css';

// Stylised vector map matching the mockup (no external map API needed).
export default function ParkingMap({ parkings, selectedId, onSelect }) {
  return (
    <div className="map-wrap">
      <svg className="map-bg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <rect width="100" height="100" fill="#eaf0f7" />
        {/* parks / greens (اهواز) */}
        <rect x="2" y="4" width="17" height="13" rx="3" fill="#d8ebd6" />
        <rect x="76" y="72" width="22" height="22" rx="3" fill="#d8ebd6" />
        <circle cx="12" cy="86" r="8" fill="#d8ebd6" />

        {/* Karun river — winding band through the city */}
        <path d="M44 -6 C 36 16, 58 32, 46 52 C 36 70, 58 86, 48 106"
          stroke="#a6d0ea" strokeWidth="25" fill="none" strokeLinecap="round" />
        <path d="M44 -6 C 36 16, 58 32, 46 52 C 36 70, 58 86, 48 106"
          stroke="#c4e1f5" strokeWidth="15" fill="none" strokeLinecap="round" />

        {/* roads */}
        <g stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.95">
          <path d="M-5 24 L105 19" />
          <path d="M-5 74 L105 69" />
          <path d="M12 -5 L18 105" />
          <path d="M84 -5 L90 105" />
        </g>
        <g stroke="#f1f4f8" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M-5 50 L105 46" />
          <path d="M70 -5 L76 105" />
        </g>

        {/* bridges over the Karun (پل‌های کارون) */}
        <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round">
          <path d="M33 29 L59 32" />
          <path d="M35 79 L61 81" />
        </g>
        <g stroke="#b9cbe0" strokeWidth="1.2" strokeLinecap="round">
          <path d="M33 29 L59 32" />
          <path d="M35 79 L61 81" />
        </g>
      </svg>

      {/* city label */}
      <div className="map-city">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.6" />
        </svg>
        اهواز • رود کارون
      </div>

      <div className="map-pins">
        {parkings.map((p) => {
          if (!p.pin) return null;
          const active = selectedId === p.id;
          return (
            <button
              key={p.id}
              className={`map-pin tone-${p.pin.tone} ${active ? 'active' : ''}`}
              style={{ right: `${p.pin.x}%`, top: `${p.pin.y}%` }}
              onClick={() => onSelect(p.id)}
              aria-label={p.name}
            >
              <span className="pin-head">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                  <rect x="5" y="5" width="14" height="14" rx="3.5" />
                  <path d="M10 16V9h3a2.2 2.2 0 0 1 0 4.4h-3" />
                </svg>
              </span>
              <span className="pin-tail" />
              {p.pin.label ? <span className="pin-badge">{fa(p.pin.label)}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
