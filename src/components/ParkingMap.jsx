import { useCallback, useEffect, useRef, useState } from 'react';
import { fa } from '../data/mock';
import './ParkingMap.css';

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

// Stylised vector map of Ahvaz (no external map API needed) with
// pinch-free zoom (buttons + wheel) and drag-to-pan.
export default function ParkingMap({ parkings, selectedId, onSelect, focus }) {
  const viewportRef = useRef(null);
  const [view, setView] = useState({ zoom: 1, tx: 0, ty: 0 });
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);
  const moved = useRef(false);

  // keep the canvas covering the viewport for a given zoom
  const clamp = useCallback((zoom, tx, ty) => {
    const el = viewportRef.current;
    if (!el) return { zoom, tx: 0, ty: 0 };
    const maxX = ((zoom - 1) * el.clientWidth) / 2;
    const maxY = ((zoom - 1) * el.clientHeight) / 2;
    return {
      zoom,
      tx: Math.max(-maxX, Math.min(maxX, tx)),
      ty: Math.max(-maxY, Math.min(maxY, ty)),
    };
  }, []);

  const zoomBy = useCallback((factor) => {
    setView((v) => {
      const zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, v.zoom * factor));
      const scale = zoom / v.zoom;
      return clamp(zoom, v.tx * scale, v.ty * scale);
    });
  }, [clamp]);

  const resetView = useCallback(() => setView({ zoom: 1, tx: 0, ty: 0 }), []);

  // center the map on a pin (used by the search box)
  const centerOn = useCallback((parking, zoom) => {
    const el = viewportRef.current;
    if (!el || !parking?.pin) return;
    const W = el.clientWidth;
    const H = el.clientHeight;
    // pin position in unscaled px: `right: x%` → left = (1 - x/100) * W
    const px = (1 - parking.pin.x / 100) * W;
    const py = (parking.pin.y / 100) * H;
    setView(clamp(zoom, -(px - W / 2) * zoom, -(py - H / 2) * zoom));
  }, [clamp]);

  useEffect(() => {
    if (!focus?.id) return;
    const parking = parkings.find((p) => p.id === focus.id);
    centerOn(parking, 2);
    // only re-center when a new focus request arrives, not on data changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  // wheel zoom — attached manually so preventDefault works (non-passive)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      zoomBy(e.deltaY < 0 ? 1.18 : 1 / 1.18);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomBy]);

  // drag to pan (no pointer capture — it would swallow pin clicks)
  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, y: e.clientY };
    moved.current = false;
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) {
      moved.current = true;
      setDragging(true);
    }
    drag.current = { x: e.clientX, y: e.clientY };
    setView((v) => clamp(v.zoom, v.tx + dx, v.ty + dy));
  };
  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const { zoom, tx, ty } = view;
  const pinScale = 1 / Math.sqrt(zoom); // pins shrink a little as we zoom in

  return (
    <div
      className={`map-wrap ${zoom > 1 ? 'zoomed' : ''} ${dragging ? 'dragging' : ''}`}
      ref={viewportRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <div className="map-canvas" style={{ transform: `translate(${tx}px, ${ty}px) scale(${zoom})` }}>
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

        <div className="map-pins">
          {parkings.map((p) => {
            if (!p.pin) return null;
            const active = selectedId === p.id;
            return (
              <button
                key={p.id}
                className={`map-pin tone-${p.pin.tone} ${active ? 'active' : ''}`}
                style={{
                  right: `${p.pin.x}%`,
                  top: `${p.pin.y}%`,
                  transform: `translate(50%, -100%) scale(${(active ? 1.12 : 1) * pinScale})`,
                }}
                onClick={() => { if (!moved.current) onSelect(p.id); }}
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

      {/* city label */}
      <div className="map-city">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.6" />
        </svg>
        اهواز • رود کارون
      </div>

      {/* zoom controls */}
      <div className="map-zoom">
        <button onClick={() => zoomBy(1.35)} aria-label="بزرگنمایی" disabled={zoom >= MAX_ZOOM}>+</button>
        <button onClick={() => zoomBy(1 / 1.35)} aria-label="کوچک‌نمایی" disabled={zoom <= MIN_ZOOM}>−</button>
        {zoom > 1 && (
          <button onClick={resetView} aria-label="بازنشانی نقشه" className="mz-reset">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 10a8 8 0 1 1 2 6" /><path d="M4 16v-6h6" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
