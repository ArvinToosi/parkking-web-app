// iOS-style status bar at the top of the device frame
export default function StatusBar() {
  return (
    <div className="statusbar">
      <span>۹:۴۱</span>
      <div className="sb-icons">
        {/* signal */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0.5" width="3" height="11.5" rx="1" />
        </svg>
        {/* wifi */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <path d="M8.5 1C5.4 1 2.6 2.2.5 4.2l1.4 1.4C3.6 4 5.9 3 8.5 3s4.9 1 6.6 2.6L16.5 4.2C14.4 2.2 11.6 1 8.5 1Z" opacity=".9" />
          <path d="M8.5 5.2c-1.8 0-3.5.7-4.8 1.9l1.5 1.5c.9-.8 2-1.3 3.3-1.3s2.4.5 3.3 1.3l1.5-1.5C12 5.9 10.3 5.2 8.5 5.2Z" />
          <circle cx="8.5" cy="10.3" r="1.6" />
        </svg>
        {/* battery */}
        <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" opacity=".4" />
          <rect x="2" y="2" width="18" height="9" rx="2" fill="currentColor" />
          <rect x="24" y="4" width="2" height="5" rx="1" fill="currentColor" opacity=".4" />
        </svg>
      </div>
    </div>
  );
}
