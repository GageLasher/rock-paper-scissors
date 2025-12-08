console.log("Hello, World!");
 const userChoice = getUserChoice();
const computerChoice = getComputerChoice();


function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);
    if (random === 0) {
        return "rock";
    } else if (random === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getUserChoice() {
    let userInput = prompt("Choose rock, paper, or scissors:");
    userInput = userInput.toLowerCase();
    return userInput;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        return "You win!";
    } else {
        computerScore++;
        return "Computer wins!";
    }
}
console.log(playRound(userChoice, computerChoice));
for (let i = 0; i < 5; i++) {
    const userChoice = getUserChoice();
    const computerChoice = getComputerChoice();
    console.log(`Round ${i + 1}:`);
    console.log(`You chose: ${userChoice}`);
    console.log(`Computer chose: ${computerChoice}`);
    console.log(playRound(userChoice, computerChoice));
    console.log(`Score - You: ${humanScore}, Computer: ${computerScore}`);      
}
}

playGame();


