const NAME_PARTICLES = ['van', 'de', 'der', 'ter', 'dos', 'da', 'di'];

/** "Virgil van Dijk" -> "van Dijk", "Raúl" -> "Raúl". */
export function surname(name) {
  const words = name.split(' ');
  if (words.length === 1) return name;
  const particle = words.findIndex((w, i) => i > 0 && NAME_PARTICLES.includes(w));
  return particle > -1 ? words.slice(particle).join(' ') : words[words.length - 1];
}

export function initials(name) {
  const words = name.split(' ');
  return (words[0][0] + (words.length > 1 ? surname(name)[0].toUpperCase() : '')).toUpperCase();
}

/** Joins class names, skipping falsy values. */
export const cx = (...names) => names.filter(Boolean).join(' ');

export const formatRecord = ({ won, drawn, lost }) => `${won}\u2013${drawn}\u2013${lost}`;

export function formatOdds(share) {
  if (share === 0) return '0%';
  if (share < 0.001) return '<0.1%';
  return `${(share * 100).toFixed(share < 0.1 ? 1 : 0)}%`;
}

export function buildShareText({ mode, record, verdictTitle, picks, slots }) {
  const xi = slots.map((s) => `${s.label} ${surname(picks[s.id].name)}`).join(', ');
  const modeName = mode === 'blind' ? 'Blind' : 'Classic';
  return `Perfect 38 (${modeName}): ${formatRecord(record)}, ${record.points} pts. ${verdictTitle}. XI: ${xi}.`;
}
