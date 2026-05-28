// Select all cells and status text
let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");

// Game variables
let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

// Winning positions
const winningConditions = [
    [0,1,2], [3,4,5], [6,7,8],   // Rows
    [0,3,6], [1,4,7], [2,5,8],   // Columns
    [0,4,8], [2,4,6]             // Diagonals
];

// Add click event to each cell
cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

// When a cell is clicked
function handleCellClick() {
    const index = this.getAttribute("data-index");

    // If cell is already filled or game is over, do nothing
    if (board[index] !== "" || !gameActive) {
        return;
    }

    // Update board and UI
    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    // Check for winner or draw
    checkResult();
}

// Check win or draw
function checkResult() {
    let win = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];

        if (board[a] === "" || board[b] === "" || board[c] === "") continue;

        if (board[a] === board[b] && board[b] === board[c]) {
            win = true;
            break;
        }
    }

    if (win) {
        statusText.textContent = `Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;
    }

    // Draw condition
    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    // Change player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

// Restart the game
function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    board = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = "Player X's turn";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}
