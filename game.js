function GetComputerChoice() {
    let max=3;
    if (Math.random()*max < 1) {
        return 'rock';  
    } else if (Math.random()*max < 2) {
        return 'paper';
    } else {
        return 'scissors';
    }
}
function getHumanChoice() {
    let choise = prompt("Enter rock, paper or scissors:");
    choise = choise.toLowerCase();
    if(choise === 'rock' || choise === 'paper' || choise === 'scissors') {
        return choise;
    } else {
        alert("Invalid choice, please try again.");
        return getHumanChoice();
    }
}




let humanScore = 0;
let computerScore = 0;


function playGame() {
   function playRound(humanChoice, computerChoice ) {
    if(humanChoice == 'rock' && computerChoice == 'paper'){
        console.log("You lose! Paper beats Rock");
        computerScore++;
    } else if(humanChoice == 'rock' && computerChoice == 'scissors'){
        console.log("You win! Rock beats Scissors");
        humanScore++;
    }else if (humanChoice == 'paper' && computerChoice == 'scissors'){
        console.log("You lose! Scissors beats Paper");
        computerScore++;
    }else if(humanChoice == 'scissors' && computerChoice == 'paper'){
        console.log("You win! Scissors beats Paper");
        humanScore++;
    }else if(humanChoice == 'paper' && computerChoice == 'rock'){
        console.log("You win! Paper beats Rock");
        humanScore++;
    }else if(humanChoice == 'scissors' && computerChoice == 'rock'){
        console.log("You lose! Rock beats Scissors");
        computerScore++;
    }else{
        console.log("Tie");
    }
} 
const humanSelection = getHumanChoice();
const computerSelection = GetComputerChoice();
playRound(humanSelection, computerSelection);
}
for (let i = 0; i < 5; i++) {
    playGame();
}
if (humanScore > computerScore) {
    console.log("Congratulations! You won the game!");
}else if (computerScore > humanScore) {
    console.log("Sorry! The computer won the game!");
}else {
    console.log("The game ended in a tie!");
}