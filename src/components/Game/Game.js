import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';

import GuessForm from '../GuessForm';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants.js';
import UserGuesses from '../UserGuesses';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guessHistory, setGuessHistory] = React.useState([]);

  const handleSubmitGuess = (userGuess) => {
    if (guessHistory.length === NUM_OF_GUESSES_ALLOWED) return;

    const nextGuess = [...guessHistory, userGuess];
    setGuessHistory(nextGuess);
  };

  return (
    <>
      <UserGuesses answer={answer} guessHistory={guessHistory} />
      <GuessForm handleSubmitGuess={handleSubmitGuess} />
    </>
  );
}

export default Game;
