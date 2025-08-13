let secretNumber;
let triesLeft;
let guesses;

function startGame() {
  secretNumber = Math.floor(Math.random() * 20) + 1;
  triesLeft = 6;
  guesses = [];
  document.getElementById('feedback').textContent = '';
  document.getElementById('triesLeft').textContent = triesLeft;
  document.getElementById('guessHistory').textContent = '';
  document.getElementById('guessInput').value = '';
}

document.getElementById('guessBtn').addEventListener('click', function () {
  const guess = parseInt(document.getElementById('guessInput').value);
  if (isNaN(guess) || guess < 1 || guess > 20) {
    document.getElementById('feedback').textContent = 'Please enter a number between 1 and 20.';
    return;
  }

  guesses.push(guess);
  triesLeft--;
  document.getElementById('triesLeft').textContent = triesLeft;
  document.getElementById('guessHistory').textContent = guesses.join(', ');

  if (guess === secretNumber) {
    document.getElementById('feedback').textContent = `🎉 Correct! The number was ${secretNumber}.`;
  } else if (triesLeft === 0) {
    document.getElementById('feedback').textContent = `💀 Game Over! The number was ${secretNumber}.`;
  } else if (guess < secretNumber) {
    document.getElementById('feedback').textContent = '📈 Too low!';
  } else {
    document.getElementById('feedback').textContent = '📉 Too high!';
  }
});

document.getElementById('newGameBtn').addEventListener('click', startGame);

startGame();