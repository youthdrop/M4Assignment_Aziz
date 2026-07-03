// Get the users choice 
let userChoice = prompt("Enter rock, paper, or scissors:");
// check if user entered something 
if (userChoice !== null) {
    userChoice = userChoice.toLowerCase();
}
// valdiate choice if (userChoice !== "rock" && userChoice !== "paper" && userChoice !== "scissors") {
if (userChoice !== "rock" && userChoice !== "paper" && userChoice !== "scissors") {
    alert("Invalid choice! Please refresh and enter rock, paper, or scissors.");
} else {
//generate computer's choice 
  let randomNumber = Math.floor(Math.random() * 3);

    let computerChoice;

    if (randomNumber === 0) {
        computerChoice = "rock";
    } else if (randomNumber === 1) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }
    //determine th ewiner 
     if (userChoice === computerChoice) {
        alert("Tie! You both chose " + userChoice + ".");
    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        alert("You win! You chose " + userChoice + " and the computer chose " + computerChoice + ".");
    } else {
        alert("Computer wins! You chose " + userChoice + " and the computer chose " + computerChoice + ".");
    }
}