import React from 'react';

function ResultBanner({ gameResult, answer, numberOfGuess }) {
  if (gameResult === 'success') {
    return (
      <div className="happy banner">
        <p>
          <strong>Congratulations!</strong> Got it in{' '}
          <strong>{`${numberOfGuess} ${
            numberOfGuess > 1 ? 'guesses' : 'guess'
          }`}</strong>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="sad banner">
      <p>
        Sorry, the correct answer is <strong>{answer}</strong>.
      </p>
    </div>
  );
}

export default ResultBanner;
