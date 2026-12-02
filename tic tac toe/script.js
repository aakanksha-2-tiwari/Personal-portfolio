const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const xScoreText = document.getElementById("xScore");
const oScoreText = document.getElementById("oScore");
const drawScoreText = document.getElementById("drawScore");

const xCard = document.getElementById("xCard");
const oCard = document.getElementById("oCard");

const restartBtn = document.getElementById("restartBtn");
const resetBtn = document.getElementById("resetBtn");

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let gameActive = true;

let scores = {
    X: 0,
    O: 0,
    draw: 0
};

// All possible winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

// Handle cell click
cells.forEach(cell => {
    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (board[index] !== "" || !gameActive) {
            return;
        }

        board[index] = currentPlayer;

        cell.textContent = currentPlayer;

        if (currentPlayer === "O") {
            cell.classList.add("o-mark");
        }

        checkWinner();
    });
});

// Check winner
function checkWinner() {

    let winningCombo = null;

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            winningCombo = combination;
            break;
        }
    }

    if (winningCombo) {

        gameActive = false;

        winningCombo.forEach(index => {
            cells[index].classList.add("winner");
        });

        scores[currentPlayer]++;

        updateScores();

        statusText.textContent =
            `PLAYER ${currentPlayer} WINS! 🎉`;

        return;
    }

    // Check draw
    if (!board.includes("")) {

        gameActive = false;

        scores.draw++;

        updateScores();

        statusText.textContent = "IT'S A DRAW!";

        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateTurn();
}

// Update turn indicator
function updateTurn() {

    statusText.textContent =
        `PLAYER ${currentPlayer}'S TURN`;

    xCard.classList.toggle(
        "active",
        currentPlayer === "X"
    );

    oCard.classList.toggle(
        "active",
        currentPlayer === "O"
    );
}

// Update scoreboard
function updateScores() {

    xScoreText.textContent = scores.X;
    oScoreText.textContent = scores.O;
    drawScoreText.textContent = scores.draw;
}

// Start a new round
function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    gameActive = true;

    currentPlayer = "X";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.disabled = false;

        cell.classList.remove(
            "winner",
            "o-mark"
        );
    });

    updateTurn();
}

// Reset all scores
function resetScore() {

    scores = {
        X: 0,
        O: 0,
        draw: 0
    };

    updateScores();

    restartGame();
}

// Button events
restartBtn.addEventListener("click", restartGame);

resetBtn.addEventListener("click", resetScore);

// Initialize game
updateScores();
updateTurn();