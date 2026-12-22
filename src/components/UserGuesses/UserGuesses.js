import React from 'react';

function UserGuesses({ guessHistory }) {
  return (
    <div className="guess-results">
      {guessHistory.map((item, index) => (
        <p key={index} className="guess">
          {item}
        </p>
      ))}
    </div>
  );
}

export default UserGuesses;
