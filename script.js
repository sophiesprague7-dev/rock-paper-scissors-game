const rockbtn = document.getElementById("rock");
const paperbtn = document.getElementById("paper");
const scissorsbtn = document.getElementById("scissors");
const resultMsg = document.getElementById("result");
const resetBtn = document.getElementById("reset-button");

let playerScore = 0;
let computerScore = 0;

function playGame(playerHand) {
  const choices = ["Rock", "Paper", "Scissors"];
  const computerHand = Math.floor(Math.random() * 3);
  // Add logic to determine the winner
  let result;
  if (playerHand === computerHand) {
    result = "It's a tie!";
  } else if (
    (playerHand === 0 && computerHand === 2) ||
    (playerHand === 1 && computerHand === 0) ||
    (playerHand === 2 && computerHand === 1)
  ) {
    result = `You win! ${choices[playerHand]} beats ${choices[computerHand]}`;

    playerScore++;
  } else {
    result = `You lose! ${choices[computerHand]} beats ${choices[playerHand]}`;

    computerScore++;
  }
  document.getElementById("player-score").textContent = playerScore;
  document.getElementById("computer-score").textContent = computerScore;

  return (resultMsg.textContent = result);
}

rockbtn.addEventListener("click", () => playGame(0));
paperbtn.addEventListener("click", () => playGame(1));
scissorsbtn.addEventListener("click", () => playGame(2));

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  document.getElementById("player-score").textContent = playerScore;
  document.getElementById("computer-score").textContent = computerScore;
  resultMsg.textContent = "Game reset. Play again!";
}
resetBtn.addEventListener("click", resetGame);
