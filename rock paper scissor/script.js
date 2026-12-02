let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");

const userScoreDisplay = document.getElementById("user-score");
const computerScoreDisplay = document.getElementById("computer-score");
const result = document.getElementById("result");
const moves = document.getElementById("moves");
const resetBtn = document.getElementById("reset-btn");

const options = ["rock", "paper", "scissors"];

// Computer randomly selects an option
function computerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
}

// Play game
function playGame(userChoice) {

    const computer = computerChoice();

    let message = "";

    if (userChoice === computer) {
        message = "It's a Draw! 🤝";
    }

    else if (
        (userChoice === "rock" && computer === "scissors") ||
        (userChoice === "paper" && computer === "rock") ||
        (userChoice === "scissors" && computer === "paper")
    ) {
        userScore++;
        message = "You Win! 🎉";
    }

    else {
        computerScore++;
        message = "Computer Wins! 🤖";
    }

    // Update score
    userScoreDisplay.textContent = userScore;
    computerScoreDisplay.textContent = computerScore;

    // Display result
    result.textContent = message;

    moves.textContent =
        "Your move: " + userChoice +
        " | Computer: " + computer;
}

// Add click events
choices.forEach(button => {

    button.addEventListener("click", function() {

        const userChoice = this.dataset.choice;

        playGame(userChoice);

    });

});

// Reset game
resetBtn.addEventListener("click", function() {

    userScore = 0;
    computerScore = 0;

    userScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;

    result.textContent = "Make your move!";

    moves.textContent = "Your move: - | Computer: -";

});