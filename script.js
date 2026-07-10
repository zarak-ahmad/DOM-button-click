// //  Select both elements using document.querySelector
// const paragraph = document.querySelector("#target-paragraph");
// const box = document.querySelector("#target-div");

// //  Change the paragraph text
// paragraph.innerText = "The text has been updated by JavaScript!";

// //  Change the div's background color, width, and height
// box.style.backgroundColor = "black";
// box.style.width = "200px";
// box.style.height = "200px";



// 1. Select both elements
const button = document.querySelector("#action-button");
const paragraph = document.querySelector("#target-paragraph");

// 2. Add a click event listener to the button
button.addEventListener("click", () => {
    // 3. Change the paragraph text when the button is clicked
    paragraph.innerText = "The button was clicked, and the text has been updated!";
});




