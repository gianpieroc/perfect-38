const BARS = [
  ['Attack', 'attack'],
  ['Midfield', 'midfield'],
  ['Defence', 'defence'],
  ['Keeper', 'keeper'],
];

/** Bars run from a rating of 60 (empty) to 100 (full). */
const fill = (v) => Math.max(0, Math.min(100, ((v - 60) / 40) * 100));

export default function LineBars({ lines }) {
  return (
    <>
      {BARS.map(([label, key]) => (
        <div className="lbar" key={key}>
          <span>{label}</span>
          <span className="trk">
            <i style={{ width: `${fill(lines[key])}%` }} />
          </span>
          <b>{Math.round(lines[key])}</b>
        </div>
      ))}
    </>
  );
}
