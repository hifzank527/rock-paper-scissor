//append value function starts here
let comScore = Number(localStorage.getItem("comScore") || 0);
let useScore = Number(localStorage.getItem("useScore") || 0);
const userScore = document.getElementById("userScore");
const computerScore = document.getElementById("computerScore");
const winnerCard = document.getElementById("winnerCard");
const winner = document.getElementById("winnerText");
let gameInput = document.getElementById("gameInput");
const result = document.getElementById("result");
const result2 = document.getElementById("result2");
const reset = document.getElementById("reset");

userScore.textContent = useScore;
computerScore.textContent = comScore;


function appendValue(value) {

    let choice = ["Rock", "Paper", "Scissor"];
    let computerChoice = choice[Math.floor(Math.random() * 3)]
    let userChoice = gameInput.value

    userChoice += value

    if (userChoice === "Rock" && computerChoice === "Scissor" || userChoice === "Scissor" && computerChoice === "Paper" || userChoice === "Paper" && computerChoice === "Rock") {
        result.textContent = "YOU WIN!! 🎉🎉"
        result2.textContent = `You Choose : ${userChoice} and Computer Choose : ${computerChoice}`
        useScore++;
        localStorage.setItem("useScore", useScore)
        userScore.textContent = useScore
        if (userScore.textContent == "10") {
            winnerCard.style.display = "flex";
            winner.textContent = "You are the winner!! 🏆🏆"
        }
    }
    else if (userChoice === computerChoice) {
        result.textContent = "BOTH SAME DRAW!! 🥲🥲"
        result2.textContent = `You Choose : ${userChoice} and Computer Choose : ${computerChoice}`
    }
    else if (userChoice === "Scissor" && computerChoice === "Rock" || userChoice === "Paper" && computerChoice === "Scissor" || userChoice === "Rock" && computerChoice === "Paper") {
        result.textContent = "YOU LOSE!! 💔💔💔"
        result2.textContent = `You Choose : ${userChoice} and Computer Choose : ${computerChoice}`
        comScore++;
        localStorage.setItem("comScore", comScore);
        computerScore.textContent = comScore
        if (computerScore.textContent == "10") {
            winnerCard.style.display = "flex";
            winner.textContent = "You lose the game!! 🤖🏆"
        }
    }
    userChoice = "";
}

//append value function ends here


reset.addEventListener("click", () => {
    useScore = 0;
    comScore = 0;
    userScore.textContent = "0"
    computerScore.textContent = "0"
    result.textContent = "";
    result2.textContent = "";
    localStorage.clear()
    winnerCard.style.display = "none";
    appendValue(value)
})
