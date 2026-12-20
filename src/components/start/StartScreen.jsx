import { MODES } from '../../game/constants';
import { loadBest } from '../../lib/storage';
import AppBar from '../common/AppBar';
import ModeCard from './ModeCard';

const STEPS = [
  ['Spin', 'You get a club and a decade.'],
  ['Pick', 'Choose one player from that squad.'],
  ['Place', 'Put him in an open spot in your 4-3-3.'],
  ['Play', 'After eleven picks, your side plays 38 matches.'],
];

export default function StartScreen({ onStart }) {
  return (
    <>
      <AppBar />
      <section className="hero">
        <p className="eyebrow">A football draft game</p>
        <h1>Can you go 38&ndash;0?</h1>
        <p className="lede">
          Spin a club and a decade. Draft one player into each of eleven spots. Then your XI plays a
          full 38-game league season, and every single match has to be a win.
        </p>
      </section>

      <div className="modes">
        {MODES.map((mode) => (
          <ModeCard key={mode.id} mode={mode} best={loadBest(mode.id)} onSelect={onStart} />
        ))}
      </div>

      <ol className="steps">
        {STEPS.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>

      <p className="note">
        You get two rerolls for the whole draft: one for the club, one for the decade. A balanced
        side beats a pile of forwards, because goals against count too. A player placed out of
        position plays at 80% of his rating. Ratings are editorial estimates for each player&rsquo;s
        level in that decade at that club, not official data.
      </p>
    </>
  );
}
