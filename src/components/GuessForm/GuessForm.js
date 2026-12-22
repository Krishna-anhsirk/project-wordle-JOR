import React from 'react';

function GuessForm() {
  const [userGuess, setUserGuess] = React.useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (userGuess.length !== 5) {
      return;
    }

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
        // pattern="[A-Z]{5}"
        maxLength={5}
        onChange={(e) => setUserGuess(e.target.value.toUpperCase())}
      />
    </form>
  );
}

export default GuessForm;
