export default function Switch({ on, onChange }) {
  return (
    <button
      type="button"
      className={`switch ${on ? 'on' : ''}`}
      role="switch"
      aria-checked={on}
      onClick={onChange}
    />
  );
}
