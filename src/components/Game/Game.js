import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';

import GuessForm from '../GuessForm';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants.js';
import UserGuesses from '../UserGuesses';
import ResultBanner from '../ResultBanner/ResultBanner.js';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guessHistory, setGuessHistory] = React.useState([]);
  const [gameResult, setGameResult] = React.useState(null);

  const handleSubmitGuess = (userGuess) => {
    if (userGuess === answer) setGameResult('success');

    const nextGuess = [...guessHistory, userGuess];
    if (nextGuess.length === NUM_OF_GUESSES_ALLOWED && userGuess !== answer) {
      setGameResult('failure');
    }
    setGuessHistory(nextGuess);
  };

  return (
    <>
      <UserGuesses answer={answer} guessHistory={guessHistory} />
      <GuessForm
        gameResult={gameResult}
        handleSubmitGuess={handleSubmitGuess}
      />
      {gameResult && (
        <ResultBanner
          gameResult={gameResult}
          numberOfGuess={guessHistory.length}
          answer={answer}
        />
      )}
    </>
  );
}

export default Game;
