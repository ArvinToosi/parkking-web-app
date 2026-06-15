import { fa } from '../data/mock';
import './ParkingMap.css';

// Stylised vector map matching the mockup (no external map API needed).
export default function ParkingMap({ parkings, selectedId, onSelect }) {
  return (
    <div className="map-wrap">
      <svg className="map-bg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <rect width="100" height="100" fill="#eef1f6" />
        {/* parks / greens */}
        <rect x="2" y="60" width="20" height="18" rx="3" fill="#dcebd8" />
        <rect x="70" y="8" width="16" height="14" rx="3" fill="#dcebd8" />
        {/* water */}
        <path d="M82 58 Q98 56 100 70 L100 100 L80 100 Q78 78 82 58 Z" fill="#cfe4f2" />
        {/* roads */}
        <g stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.95">
          <path d="M-5 28 L105 22" />
          <path d="M-5 78 L105 70" />
          <path d="M18 -5 L24 105" />
          <path d="M58 -5 L66 105" />
          <path d="M88 -5 L92 105" />
        </g>
        <g stroke="#f2f4f8" strokeWidth="2.5" strokeLinecap="round" fill="none">
          <path d="M-5 48 L105 44" />
          <path d="M40 -5 L44 105" />
          <path d="M-5 92 L105 88" />
        </g>
      </svg>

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
