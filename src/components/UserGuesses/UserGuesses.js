import React from 'react';

import Guess from '../Guess';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants.js';
import { range } from '../../utils.js';

function UserGuesses({ guessHistory, answer }) {
  const stubGuesses = range(guessHistory.length, NUM_OF_GUESSES_ALLOWED, 1);

  return (
    <div className="guess-results">
      {/* User guess */}
      {guessHistory.map((word, index) => (
        <Guess answer={answer} key={index} word={word} />
      ))}

      {/* Empty cells */}
      {guessHistory.length < NUM_OF_GUESSES_ALLOWED &&
        stubGuesses.map((num) => <Guess key={num} />)}
    </div>
  );
}

export default UserGuesses;
