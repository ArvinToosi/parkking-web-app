import { useApp } from '../context/AppContext';
import Icon from './Icon';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  const icon =
    toast.type === 'danger' ? 'xCircle' : toast.type === 'info' ? 'info' : 'checkCircle';
  return (
    <div className="toast-wrap">
      <div className={`toast ${toast.type || ''}`}>
        <Icon name={icon} size={18} strokeWidth={2} />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
