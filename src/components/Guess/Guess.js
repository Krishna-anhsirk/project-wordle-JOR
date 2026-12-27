import React from 'react';
import { checkGuess } from '../../game-helpers';

function Guess({ word, answer }) {
  if (!word) {
    return (
      <p className="guess">
        <span className="cell"></span>
        <span className="cell"></span>
        <span className="cell"></span>
        <span className="cell"></span>
        <span className="cell"></span>
      </p>
    );
  }

  const validatedWord = checkGuess(word, answer);

  return (
    <p className="guess">
      {validatedWord.map(({ letter, status }, index) => (
        <span key={index} className={`cell ${status}`}>
          {letter}
        </span>
      ))}
    </p>
  );
}

export default Guess;
