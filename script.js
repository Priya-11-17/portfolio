// Display a message when the page is loaded

document.addEventListener("DOMContentLoaded", function () {

    console.log("Priya's portfolio loaded successfully.");

});

// Button interaction

const buttons = document.querySelectorAll(".btn");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        console.log("Button clicked:", button.textContent);

    });

});