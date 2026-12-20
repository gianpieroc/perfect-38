import { useState } from 'react';
import Game from './components/Game';
import StartScreen from './components/start/StartScreen';

export default function App() {
  const [mode, setMode] = useState(null); // null = start screen
  const [run, setRun] = useState(0); // changes on "Draft again" to remount a fresh game

  return (
    <div className="wrap">
      {mode ? (
        <Game
          key={run}
          mode={mode}
          onAgain={() => setRun((n) => n + 1)}
          onHome={() => {
            setMode(null);
            setRun((n) => n + 1);
          }}
        />
      ) : (
        <StartScreen onStart={setMode} />
      )}
    </div>
  );
}
