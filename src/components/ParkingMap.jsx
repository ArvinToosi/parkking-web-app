import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fa } from '../data/mock';
import './ParkingMap.css';

// Real map of Ahvaz via Leaflet + OpenStreetMap tiles.
const AHVAZ_CENTER = [31.3255, 48.6773];
const INITIAL_ZOOM = 13;

const PIN_SVG =
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2">' +
  '<rect x="5" y="5" width="14" height="14" rx="3.5"/>' +
  '<path d="M10 16V9h3a2.2 2.2 0 0 1 0 4.4h-3"/></svg>';

function makeIcon(parking, active) {
  const { tone, label } = parking.pin;
  return L.divIcon({
    className: 'pk-marker',
    iconSize: [46, 66],
    iconAnchor: [23, 53], // tip of the pin tail
    html:
      `<div class="map-pin tone-${tone}${active ? ' active' : ''}">` +
      `<span class="pin-head">${PIN_SVG}</span>` +
      `<span class="pin-tail"></span>` +
      (label ? `<span class="pin-badge">${fa(label)}</span>` : '') +
      `</div>`,
  });
}

export default function ParkingMap({ parkings, selectedId, onSelect, focus }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef(null);

  // init the map once
  useEffect(() => {
    const map = L.map(containerRef.current, {
      center: AHVAZ_CENTER,
      zoom: INITIAL_ZOOM,
      minZoom: 11,
      maxZoom: 18,
      zoomControl: false,
      attributionControl: false,
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    L.control.attribution({ position: 'topright', prefix: false }).addTo(map);
    L.control.zoom({ position: 'topleft', zoomInTitle: 'بزرگنمایی', zoomOutTitle: 'کوچک‌نمایی' }).addTo(map);
    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    // the device frame settles its size right after mount
    setTimeout(() => map.invalidateSize(), 120);
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // (re)draw markers whenever data or selection changes
  useEffect(() => {
    const layer = markersRef.current;
    if (!layer) return;
    layer.clearLayers();
    parkings.forEach((p) => {
      if (!p.pin) return;
      const marker = L.marker([p.pin.lat, p.pin.lng], {
        icon: makeIcon(p, selectedId === p.id),
        title: p.name,
        riseOnHover: true,
      });
      marker.on('click', () => onSelect(p.id));
      layer.addLayer(marker);
    });
  }, [parkings, selectedId, onSelect]);

  // fly to a parking picked from the search box
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focus?.id) return;
    const parking = parkings.find((p) => p.id === focus.id);
    if (parking?.pin) map.flyTo([parking.pin.lat, parking.pin.lng], 16, { duration: 0.9 });
    // only re-center on a new focus request, not on data changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  return (
    <div className="map-wrap">
      <div ref={containerRef} className="map-leaflet" />
      {/* city label */}
      <div className="map-city">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.6" />
        </svg>
        اهواز • نقشه واقعی
      </div>
    </div>
  );
}
