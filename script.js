const cells = document.querySelectorAll(".cell");
const strikeLine = document.getElementById("strike-line");
const turnIndicator = document.getElementById("turn-indicator");
const restartBtn = document.getElementById("restart");
const result = document.getElementById("result");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diagonals
];

function checkWin() {
  for (let combo of winningCombinations) {
    const [a,b,c] = combo;
    if(board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameActive = false;
      result.textContent = `Player ${currentPlayer} Wins! 🎉`;
      drawStrikeLine(combo);
      return;
    }
  }
  if(!board.includes("")) {
    gameActive = false;
    result.textContent = "It's a Draw! 🤝";
  }
}

function drawStrikeLine(combo) {
  const boardRect = document.querySelector(".board").getBoundingClientRect();
  const cellRectA = cells[combo[0]].getBoundingClientRect();
  const cellRectC = cells[combo[2]].getBoundingClientRect();

  const startX = cellRectA.left - boardRect.left + cellRectA.width/2;
  const startY = cellRectA.top - boardRect.top + cellRectA.height/2;
  const endX = cellRectC.left - boardRect.left + cellRectC.width/2;
  const endY = cellRectC.top - boardRect.top + cellRectC.height/2;

  const length = Math.hypot(endX - startX, endY - startY);
  const angle = Math.atan2(endY - startY, endX - startX) * 180 / Math.PI;

  strikeLine.style.width = `${length}px`;
  strikeLine.style.top = `${startY}px`;
  strikeLine.style.left = `${startX}px`;
  strikeLine.style.transform = `rotate(${angle}deg)`;
}

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    const index = cell.getAttribute("data-index");
    if(board[index] === "" && gameActive) {
      board[index] = currentPlayer;
      cell.textContent = currentPlayer;
      checkWin();
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      if(gameActive) turnIndicator.textContent = `Player ${currentPlayer}'s Turn`;
    }
  });
});

restartBtn.addEventListener("click", () => {
  board.fill("");
  cells.forEach(cell => cell.textContent = "");
  gameActive = true;
  currentPlayer = "X";
  result.textContent = "";
  strikeLine.style.width = "0";
  turnIndicator.textContent = `Player ${currentPlayer}'s Turn`;
});
