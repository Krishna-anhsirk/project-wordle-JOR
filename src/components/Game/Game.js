import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessForm from '../GuessForm';

function Game() {
  const [userGuess, setUserGuess] = React.useState('');
  const answer = sample(WORDS);

  function onSubmit(e) {
    e.preventDefault();

    if (userGuess.length !== 5) {
      return;
    }

    console.info({ answer });
    setUserGuess('');
  }

  return (
    <>
      <GuessForm
        userGuess={userGuess}
        setUserGuess={setUserGuess}
        onSubmit={onSubmit}
      />
    </>
  );
}

export default Game;
