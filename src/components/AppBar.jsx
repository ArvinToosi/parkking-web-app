import { useNavigate } from 'react-router-dom';
import Icon from './Icon';

// Generic top app bar with optional back button + right action slot
export default function AppBar({ title, back = true, onBack, right = null }) {
  const navigate = useNavigate();
  return (
    <div className="appbar">
      {back ? (
        <button className="appbar-btn" onClick={onBack || (() => navigate(-1))} aria-label="بازگشت">
          <Icon name="chevronRight" size={24} />
        </button>
      ) : (
        right ? <div className="appbar-spacer" /> : <div className="appbar-spacer" />
      )}
      <h1>{title}</h1>
      {right || <div className="appbar-spacer" />}
    </div>
  );
}
