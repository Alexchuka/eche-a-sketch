// Adding multiple squares on a page in a Div
const container = document.querySelector("#container");

function createSquares(num) {
  for (let i = 1; i <= num; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    container.appendChild(square);

    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = "blue";
    });
  }
}
createSquares(16 * 16);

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