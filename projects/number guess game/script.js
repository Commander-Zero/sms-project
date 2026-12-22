const form = document.getElementById("guessForm");
const input = document.getElementById("guessInput");
const result = document.getElementById("result");

const num = Math.floor(Math.random() * 20) + 1;

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const guess = Number(input.value);

    if (guess === num) {
        result.textContent = "Correct! You guessed the number!";
    } 
    else if (guess > num) {
        result.textContent = "Too high! Try again.";
    } 
    else {
        result.textContent = "Too low! Try again.";
    }

    input.value = "";
});