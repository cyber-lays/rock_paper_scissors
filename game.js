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



const divv = document.createElement("div");
document.body.appendChild(divv);




const resultDiv = document.createElement("div");
document.body.appendChild(resultDiv);


function playRound(humanChoice, computerChoice ) {
    
    if(humanChoice == 'rock' && computerChoice == 'paper'){
        divv.textContent= "You lose! Paper beats Rock";
        computerScore++;
    } else if(humanChoice == 'rock' && computerChoice == 'scissors'){
        divv.textContent= "You win! Rock beats Scissors";
        humanScore++;
    }else if (humanChoice == 'paper' && computerChoice == 'scissors'){
        divv.textContent= "You lose! Scissors beats Paper";
        computerScore++;
    }else if(humanChoice == 'scissors' && computerChoice == 'paper'){
        divv.textContent= "You win! Scissors beats Paper";
        humanScore++;
    }else if(humanChoice == 'paper' && computerChoice == 'rock'){
        divv.textContent= "You win! Paper beats Rock";
        humanScore++;
    }else if(humanChoice == 'scissors' && computerChoice == 'rock'){
        divv.textContent= "You lose! Rock beats Scissors";
        computerScore++;
    }else{
        divv.textContent= "Tie";
    }

if (humanScore == 5) {
    resultDiv.textContent= "Congratulations! You won the game!........................";
}else if (computerScore == 5) {
    resultDiv.textContent = "Sorry! The computer won the game!........................";
}

}
const btnone = document.getElementById("one");
const btntwo = document.getElementById("two");
const btnthree = document.getElementById("three");

btnone.addEventListener("click", () => {playRound("rock",GetComputerChoice())});
btntwo.addEventListener("click", () => {playRound("paper",GetComputerChoice())});
btnthree.addEventListener("click", () => {playRound("scissors",GetComputerChoice())});





