console.log("Hello World")

function playGame() {
    function getComputerChoice() {
        if (ans === 1) {
            return "rock";
         } else if (ans === 2) {
            return "paper";
        } else if (ans === 3) {
            return "scissors";
        } else {
            return "error";
        }
    }
    function getRandomIntInclusive(min = 1, max = 3) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); 
    }

    let ans = getRandomIntInclusive();
    console.log(getComputerChoice());

    function getHumanChoice () {
        if (choice === "rock") {
            return "rock";
        } else if (choice === "paper") {
            return "paper";
        } else if (choice === "scissors") {
            return "scissors";
        } else {
            return "error";
        }
    }

    let choice =  window.prompt("Let's play rock, paper, scissors!!");
    console.log(getHumanChoice ());

    let humanScore = 0;
    let computerScore = 0;

    function playRound (humanChoice, computerChoice) {
        humanChoice = humanSelection;
        computerChoice = computerSelection;

        if (humanChoice === "paper" && computerChoice === "rock") {
            return "You win! Paper beats Rock! " + humanScore++;
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            return "You win! Rock beats scissors! " + humanScore++;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            return "You win! Scissors beats paper! " + humanScore++;

        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            return "You lose! Scissors beats paper! " + computerScore++;
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            return "You lose! Paper beats rock! " + computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            return "You lose! Rock beats scissors! " + computerScore++;
        } else {
            return "Draw! No one wins";
        }
    }
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    console.log(playRound());
    console.log("human score: " + humanScore + " vs computer score: " + computerScore); 
}

playGame();
playGame();
playGame();
playGame();
playGame();