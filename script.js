

function getComputerChoice() {
    const result = Math.floor(Math.random() * 3) + 1;

    if (result === 1) {
        return console.log('rock');
    } else if (result === 2) {
        return console.log('paper');
    } else if (result === 3) {
        return console.log('scissors')
    }
}

getComputerChoice()

