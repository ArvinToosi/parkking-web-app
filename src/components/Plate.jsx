import { fa } from '../data/mock';

// Iranian license plate visual. plate = { p1, letter, p2, region }
export default function Plate({ plate, size = 'md' }) {
  if (!plate) return null;
  return (
    <span className={`plate ${size === 'sm' ? 'sm' : ''}`} title="پلاک خودرو">
      <span className="pl-flag">
        <span className="pl-bars">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span>I.R</span>
      </span>
      <span className="pl-cell pl-iran">
        <span>ایران</span>
        <b>{fa(plate.region)}</b>
      </span>
      <span className="pl-cell">{fa(plate.p2)}</span>
      <span className="pl-cell pl-letter">{plate.letter}</span>
      <span className="pl-cell">{fa(plate.p1)}</span>
    </span>
  );
}
