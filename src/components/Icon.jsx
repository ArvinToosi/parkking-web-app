// Lightweight inline SVG icon set (stroke-based, currentColor)
const paths = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></>,
  homeFill: null,
  calendar: <><rect x="3" y="4.5" width="18" height="16" rx="3" /><path d="M3 9h18M8 2.5v4M16 2.5v4" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.1 15a1.65 1.65 0 0 0 .33 1.82l.05.05a2 2 0 1 1-2.83 2.83l-.05-.05a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 1 1-4 0v-.1A1.65 1.65 0 0 0 6.96 19.7l-.05.05a2 2 0 1 1-2.83-2.83l.05-.05A1.65 1.65 0 0 0 4.3 14H4a2 2 0 1 1 0-4h.1a1.65 1.65 0 0 0 1.51-2.82l-.05-.05a2 2 0 1 1 2.83-2.83l.05.05A1.65 1.65 0 0 0 11 4.3V4a2 2 0 1 1 4 0v.1a1.65 1.65 0 0 0 2.82 1.51l.05-.05a2 2 0 1 1 2.83 2.83l-.05.05A1.65 1.65 0 0 0 19.7 11H20a2 2 0 1 1 0 4h-.1a1.65 1.65 0 0 0-1.51 1z" /></>,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.6" /></>,
  car: <><path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11" /><path d="M3.5 11h17a1.5 1.5 0 0 1 1.5 1.5V17a1 1 0 0 1-1 1h-1.5M3.5 11A1.5 1.5 0 0 0 2 12.5V17a1 1 0 0 0 1 1h1.5" /><path d="M5 18v1.5M19 18v1.5M6.5 14.5h2M15.5 14.5h2" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></>,
  wallet: <><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a2 2 0 0 1 2 2v1" /><rect x="3" y="7.5" width="18" height="12" rx="2.5" /><circle cx="16.5" cy="13.5" r="1.3" fill="currentColor" stroke="none" /></>,
  chevronLeft: <path d="M14 6l-6 6 6 6" />,
  chevronRight: <path d="M10 6l6 6-6 6" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  edit: <><path d="M16.5 4.5l3 3L8 19l-4 1 1-4Z" /><path d="M14.5 6.5l3 3" /></>,
  camera: <><path d="M4 8.5h3l1.5-2h7L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13" r="3.2" /></>,
  cameraFill: <><path d="M9 6l-1.2 1.6H4.5A1.5 1.5 0 0 0 3 9.1v8.4A1.5 1.5 0 0 0 4.5 19h15a1.5 1.5 0 0 0 1.5-1.5V9.1A1.5 1.5 0 0 0 19.5 7.6h-3.3L15 6H9Z" /><circle cx="12" cy="13" r="3" fill="#fff" stroke="none" /></>,
  phone: <path d="M6.5 3.5 9 4l1 3.5-1.8 1.3a12 12 0 0 0 5 5L14.5 16l3.5 1 .5 2.5a2 2 0 0 1-2.2 2.2A16.5 16.5 0 0 1 4.3 9.2 2 2 0 0 1 6.5 3.5Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5 12 12.5l8.5-6" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /><circle cx="12" cy="15" r="1.3" fill="currentColor" stroke="none" /></>,
  bell: <><path d="M6 9a6 6 0 0 1 12 0c0 5 1.5 6.5 1.5 6.5h-15S6 14 6 9Z" /><path d="M10 19a2 2 0 0 0 4 0" /></>,
  headset: <><path d="M5 13v-1a7 7 0 0 1 14 0v1" /><rect x="3.5" y="13" width="3.5" height="6" rx="1.5" /><rect x="17" y="13" width="3.5" height="6" rx="1.5" /><path d="M19 19v.5a3 3 0 0 1-3 3h-2" /></>,
  star: <path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8L3.5 9.6l5.9-.8Z" />,
  starFill: <path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8L3.5 9.6l5.9-.8Z" fill="currentColor" />,
  logout: <><path d="M14 7V5.5A1.5 1.5 0 0 0 12.5 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.5A1.5 1.5 0 0 0 14 18.5V17" /><path d="M10 12h11M18 9l3 3-3 3" /></>,
  trash: <><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  checkCircle: <><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></>,
  xCircle: <><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>,
  alert: <><path d="M12 3 2.5 20h19L12 3Z" /><path d="M12 9.5v4.5M12 17h.01" /></>,
  history: <><path d="M3.5 12a8.5 8.5 0 1 1 2.6 6.1" /><path d="M3.5 18v-4h4" /><path d="M12 8v4.5l3 1.8" /></>,
  list: <><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" /><circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" /></>,
  clockPlus: <><circle cx="11" cy="12" r="8" /><path d="M11 8v4l2.5 1.5" /><path d="M18 16v5M15.5 18.5h5" /></>,
  receipt: <><path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 21Z" /><path d="M9 8h6M9 12h6" /></>,
  shield: <><path d="M12 3 5 5.5v5c0 4.5 3 7.8 7 9.5 4-1.7 7-5 7-9.5v-5L12 3Z" /><path d="M9 12l2 2 4-4" /></>,
  map: <><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z" /><path d="M9 4v14M15 6v14" /></>,
  tag: <><path d="M3.5 12.5 12 4h6a2 2 0 0 1 2 2v6l-8.5 8.5a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8Z" /><circle cx="16" cy="8" r="1.4" fill="currentColor" stroke="none" /></>,
  send: <path d="M21 4 3 11l6 2.5L11 20l3-5 7-11Z" />,
  navigation: <path d="M21 4 4 11l7 2 2 7 8-16Z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3.5 12h17M12 3c2.5 2.8 2.5 15 0 18M12 3c-2.5 2.8-2.5 15 0 18" /></>,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />,
  creditCard: <><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18M7 14.5h4" /></>,
  link: <><path d="M9.5 14.5l5-5" /><path d="M8 11l-2 2a3 3 0 0 0 4.2 4.2l2-2" /><path d="M16 13l2-2a3 3 0 0 0-4.2-4.2l-2 2" /></>,
  parking: <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M10 17V8h3a2.5 2.5 0 0 1 0 5h-3" /></>,
  layers: <><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="M3 13l9 5 9-5M3 16l9 5 9-5" /></>,
  chart: <><path d="M4 20V4M20 20H4" /><path d="M8 17v-5M12 17v-9M16 17v-3" /></>,
  filter: <path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4 4" /></>,
  refresh: <><path d="M3.5 12a8.5 8.5 0 0 1 14.5-6M20.5 12a8.5 8.5 0 0 1-14.5 6" /><path d="M18 3v3.5h-3.5M6 21v-3.5h3.5" /></>,
  doc: <><path d="M6 3h8l4 4v14H6V3Z" /><path d="M14 3v4h4M9 13h6M9 17h6" /></>,
  qr: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><path d="M14 14h2v2M20 14v6M14 20h6" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
  eyeOff: <><path d="M3 3l18 18" /><path d="M10.6 6.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17.7 17.7 0 0 1-3.4 4.1M6.2 7.6A17.5 17.5 0 0 0 2 12s3.5 7 10 7a10.5 10.5 0 0 0 4-.8" /><path d="M9.5 10.6A3 3 0 0 0 14.4 13.8" /></>,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5" /><path d="M16 5.2A3.5 3.5 0 0 1 16 12M21 20c0-3-1.6-4.6-4-4.9" /></>,
};

export default function Icon({ name, size = 22, className = '', strokeWidth = 1.7, style }) {
  const p = paths[name];
  if (!p) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
    >
      {p}
    </svg>
  );
}
