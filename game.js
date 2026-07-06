let playerscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll('.choice');
const Message = document.querySelector('#Message');

const playerscorePara = document.querySelector('#player-score');
const compscorePara = document.querySelector('#computer-score');    
const genComputerChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const ranIdx = Math.floor(Math.random() * 3);
    return options[ranIdx];
};

const drawGame = () => {
    Message.innerText = "It's a Draw!";
    Message.style.backgroundColor = "#081b31";
};
const showWinner = (userwin, playerChoice, compChoice) => {
    if(userwin){
        playerscore++;
        playerscorePara.innerText = playerscore;
    Message.innerText = `YOU  Wins!`;
    Message.style.backgroundColor = "green";
    } else {
        computerscore++;
        compscorePara.innerText = computerscore;    
        Message.innerText = `You lost`;
    Message.style.backgroundColor = "red";
    }
    }
const playGame = (playerChoice) => {
    console.log("player choice is", playerChoice);
    //generate computer choice
    const compChoice = genComputerChoice();
    console.log ("comp choice = ", compChoice);


    if(playerChoice=== compChoice){
    drawGame();
    } else{
        let userwin = true;
if(playerChoice=== "paper"){
    userwin = compChoice === "scissors"? false : true;
}
else if(playerChoice=== "rock"){
    userwin = compChoice === "paper"? false : true;
}
else{
    userwin = compChoice === "rock"? false : true;
}
showWinner(userwin);
};
}

choices.forEach ((choice )=> {
    choice.addEventListener('click', () => {
        const playerChoice = choice.getAttribute("id");
        playGame(playerChoice);
    });
});