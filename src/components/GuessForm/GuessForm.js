import React from 'react';

function GuessForm({ gameResult, handleSubmitGuess }) {
  const [userGuess, setUserGuess] = React.useState('');

  function handleSubmit(e) {
    e.preventDefault();

    handleSubmitGuess(userGuess);

    console.info({ userGuess });
    setUserGuess('');
  }
  return (
    <form className="guess-input-wrapper" onSubmit={handleSubmit}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        value={userGuess}
        required
        minLength={5}
        pattern="[A-Z]{5}"
        title="5 letter word"
        maxLength={5}
        onChange={(e) => setUserGuess(e.target.value.toUpperCase())}
        disabled={!!gameResult}
      />
    </form>
  );
}

export default GuessForm;
