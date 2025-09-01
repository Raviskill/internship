let boxes = document.querySelectorAll(".box");
let output = document.querySelector(".output");
let output_by_computer = document.querySelector(".output_by_computer");
let result = document.querySelector(".result"); 

function getWinner(player, computer) {
  if (player === computer) {
    return "It's a Draw ";
  }

  if (
    (player === "Stone" && computer === "Scissor") ||
    (player === "Paper" && computer === "Stone") ||
    (player === "Scissor" && computer === "Paper")
  ) {
    return "You Win ";
  } else {
    return "Computer Wins ";
  }
}

const options = ["Stone", "Paper", "Scissor"];

boxes.forEach((box) => {
  box.addEventListener("click", () => {

    const playerChoice = box.textContent;
    output.textContent = playerChoice;

    const randomChoice = options[Math.floor(Math.random() * options.length)];
    output_by_computer.textContent = randomChoice;

    result.textContent = getWinner(playerChoice, randomChoice);

    console.log("Player:", playerChoice, "| Computer:", randomChoice);
  });
});
