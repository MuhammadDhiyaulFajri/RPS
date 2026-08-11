

function getComputerChoice() {
    const result = Math.floor(Math.random() * 3) + 1;

    if (result === 1) {
        return 'rock';
    } else if (result === 2) {
        return 'paper';
    } else {
        return 'scissors'
    }
}

function getHumanChoice() {
    const result = Number(prompt('Enter rock or paper or scissors!'));

    if (result === 1) {
        return 'rock';
    } else if (result === 2) {
        return 'paper';
    } else {
        return 'scissors';
    }
}



let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    let lowerH = humanChoice.toLowerCase();
    let lowerC = computerChoice.toLowerCase();
    
    // draw
    if (lowerH === lowerC) {
        return console.log('It is a draw')
    }


    // human wins
    if (lowerH === 'rock' && lowerC === 'scissors') {
        humanScore ++
        return console.log('You win');
    } else if(lowerH === 'scissors' && lowerC === 'paper') {
        humanScore ++
        return console.log('You win');
    } else if(lowerH === 'paper' && lowerC === 'rock') {
        humanScore ++
        return console.log('You win');
    } 

    // computer wins
    if (lowerC === 'rock' && lowerH === 'scissors') {
        computerScore ++
        return console.log('Computer wins');
    } else if(lowerC === 'scissors' && lowerH === 'paper') {
        computerScore ++
        return console.log('Computer wins');
    } else if(lowerC === 'paper' && lowerH === 'rock') {
        computerScore ++
        return console.log('Computer wins');
    } 
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }
    console.log(`Final score - You: ${humanScore}, Computer: ${computerScore}`);

}

const human = getHumanChoice();
const computer = getComputerChoice();

playGame()
