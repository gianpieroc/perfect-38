import { cx } from '../../lib/format';

export default function SpinCard({ title, subtitle, busy, empty, children }) {
  return (
    <div className={cx('spin', busy && 'busy', empty && 'empty')}>
      <div className="spin-club">{title}</div>
      <div className="spin-dec">{subtitle}</div>
      {children}
    </div>
  );
}
