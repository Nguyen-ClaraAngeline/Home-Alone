document.addEventListener('DOMContentLoaded', () => {
    const words = ['panda'];
    let selectedWord = words[Math.floor(Math.random() * words.length)];
    let displayWord = Array(selectedWord.length).fill('_');
    let wrongGuesses = [];
    let maxWrongGuesses = 10; 
    let wrongGuessCount = 0;
  
    const wordDisplay = document.getElementById('word-display');
    const guessInput = document.getElementById('guess-input');
    const submitBtn = document.getElementById('submit-btn'); //change this , pas le droit
    const message = document.getElementById('message');
    const wrongLetters = document.getElementById('wrong-letters');
    const hangmanParts = document.querySelectorAll('.part');

    // Display the initial word
    wordDisplay.textContent = displayWord.join(' ');
  
    // Submit guess button
    submitBtn.addEventListener('click', () => {
      const guess = guessInput.value.toLowerCase();
      guessInput.value = '';
  
      if (guess.length !== 1 || !guess.match(/[a-z]/)) {
        message.textContent = 'Please enter a valid letter.';
        return;
      }

  
      if (selectedWord.includes(guess)) {
        for (let i = 0; i < selectedWord.length; i++) {
          if (selectedWord[i] === guess) {
            displayWord[i] = guess;
          }
        }
        wordDisplay.textContent = displayWord.join(' ');
        message.textContent = '';
      } else {
        if (!wrongGuesses.includes(guess)) {
          wrongGuesses.push(guess);
          wrongGuessCount++;
          hangmanParts[wrongGuessCount - 1].style.display = 'block';
          wrongLetters.textContent = `Wrong letters: ${wrongGuesses.join(', ')}`;
        }
        if (wrongGuessCount >= maxWrongGuesses) {
          message.textContent = `Game Over! The word was: ${selectedWord}`;
          disableInput();
        }
      }
  
      if (!displayWord.includes('_')) {
        message.textContent = 'You Win!';
        disableInput();
      }
    });
    function disableInput() {
      guessInput.disabled = true;
      submitBtn.disabled = true;
    }
  });