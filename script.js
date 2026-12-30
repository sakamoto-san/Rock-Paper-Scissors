function getComputerChoice() {
    let n = Math.floor(Math.random() * 3) + 1;
    if(n == 1) {
        return "rock";
    }
    if(n == 2) {
        return "paper";
    }
    if(n == 3) {
        return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Enter your choice (Rock, Paper, or Scissors): ");
    return choice;
}

let humanScore = 0;
let computerScore = 0;