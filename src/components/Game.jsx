import { useReducer } from 'react';
import { SQUAD_SIZE } from '../game/constants';
import { pickCount } from '../game/draft';
import { draftReducer, initDraft } from '../game/draftReducer';
import AppBar from './common/AppBar';
import DraftScreen from './draft/DraftScreen';
import ResultScreen from './result/ResultScreen';

/** One run of the game: the draft, then the season. Remount (change `key`) to start over. */
export default function Game({ mode, onAgain, onHome }) {
  const [state, dispatch] = useReducer(draftReducer, mode, initDraft);

  if (pickCount(state.picks) === SQUAD_SIZE) {
    return <ResultScreen mode={mode} picks={state.picks} onAgain={onAgain} onHome={onHome} />;
  }

  return (
    <>
      <AppBar>
        <button type="button" className="link" onClick={onHome}>
          Restart
        </button>
      </AppBar>
      <DraftScreen state={state} dispatch={dispatch} />
      <p className="sr" aria-live="polite">
        {state.message}
      </p>
    </>
  );
}
