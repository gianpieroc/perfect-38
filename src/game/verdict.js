/** A headline and a sentence for a finished season. */
export function verdictFor({ won, drawn, lost }) {
  if (won === 38) {
    return { title: 'Perfect 38', text: 'Every match won. Nobody has ever built a better side.' };
  }
  if (lost === 0) {
    return {
      title: 'Invincibles',
      text: `Unbeaten all season, but ${drawn} draw${drawn > 1 ? 's' : ''} kept it from perfect.`,
    };
  }
  if (won >= 32) {
    return {
      title: 'Runaway champions',
      text: `A title won by a mile, with just ${lost} defeat${lost > 1 ? 's' : ''}.`,
    };
  }
  if (won >= 27) {
    return {
      title: 'League champions',
      text: `Strong enough to win the league, though ${lost} defeats show the cracks.`,
    };
  }
  if (won >= 21) {
    return { title: 'Title contenders', text: 'In the race all season, but the rivals were a little better.' };
  }
  if (won >= 15) {
    return { title: 'Top-four side', text: 'Good enough for Europe. Check where the lineup is thin.' };
  }
  if (won >= 10) {
    return { title: 'Mid-table', text: 'A side with stars and holes. Balance matters more than names.' };
  }
  return { title: 'Relegation fight', text: 'This XI struggled. Look at the weakest line in the breakdown.' };
}
