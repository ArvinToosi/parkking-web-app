// ParkKing brand mark: a crowned "P" matching the official logo.
// `color` renders a solid mark (e.g. "#fff" on dark tiles); omit it for the
// brand blue gradient.
let GRAD_SEQ = 0;

export default function Logo({ size = 64, color, className, style }) {
  const gradId = color ? null : `pk-grad-${++GRAD_SEQ % 8}`;
  const fill = color || `url(#${gradId})`;
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={Math.round((size * 84) / 64)}
      viewBox="0 0 64 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="پارک کینگ"
    >
      {!color && (
        <defs>
          <linearGradient id={gradId} x1="10" y1="4" x2="54" y2="82" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3aa0ff" />
            <stop offset="1" stopColor="#1258cf" />
          </linearGradient>
        </defs>
      )}
      <g fill={fill}>
        {/* crown */}
        <circle cx="13" cy="11" r="4.6" />
        <circle cx="32" cy="6" r="5.2" />
        <circle cx="51" cy="11" r="4.6" />
        <path d="M13 15.5 C 17.5 26, 24.5 27, 32 14 C 39.5 27, 46.5 26, 51 15.5 L 46.5 30 L 17.5 30 Z" />
        {/* P letterform */}
        <g transform="translate(-19.1 10.1) scale(1.55)">
          <path d="M22 46V18h12.5c5.8 0 9.5 3.4 9.5 8.6S40.3 35.2 34.5 35.2H30V46h-8zm8-17.4h3.6c2 0 3.2-1 3.2-2.8s-1.2-2.8-3.2-2.8H30v5.6z" />
        </g>
      </g>
    </svg>
  );
}
