//1. Select the button
let button =
document.querySelector("#myButton");
//2. select the heading (h1)
let heading = 
document.querySelector("h1");
//3. Listen for a click
 button.addEventListener("click", function() {
//4. Change the text of the heading
heading.innerText = "You clicked the button!";
//5. Change the background color
document.body.style.backgroundColor = "pink";
});