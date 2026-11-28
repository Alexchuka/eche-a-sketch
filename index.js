// Adding multiple squares on a page in a Div
const container = document.querySelector("#container");
const clearBtn = document.querySelector("#clearBtn");

function createSquares(numPerSide) {
  const total = numPerSide * numPerSide;
  const squareWidth = 480 / numPerSide;

  for (let i = 1; i <= total; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    container.appendChild(square);
    square.style.width = `${squareWidth}px`;
    square.style.height = `${squareWidth}px`;

    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = `rgb(${random()}, ${random()}, ${random()})`;
    });

    // Clear the color from the screen
    clearBtn.addEventListener("click", () => {
      square.style.backgroundColor = "";
    });
  }
}

createSquares(16);

// Function to generate Random Numbers Between 0 and 255
function random() {
  return Math.floor(Math.random() * 255);
}

// A button that prompts for the number of squares to be added on a page.
const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  let userValue = prompt("Enter the number of squares you need");
  userValue = Number(userValue);

  if (userValue > 100 || userValue <= 0 || Number.isNaN(userValue)) {
    alert("Enter a number not greater than 100");
    return;
  }
  container.textContent = "";
  createSquares(userValue);
});