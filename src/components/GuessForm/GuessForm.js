import React from 'react';

function GuessForm({ userGuess, setUserGuess, onSubmit }) {
  return (
    <form className="guess-input-wrapper" onSubmit={onSubmit}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        value={userGuess}
        pattern="[A-Z]{5}"
        maxLength={5}
        onChange={(e) => setUserGuess(e.target.value.toUpperCase())}
      />
    </form>
  );
}

export default GuessForm;
