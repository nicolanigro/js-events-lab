// Mouse Events
const hoverButton = document.getElementById("hoverButton");
const mouseMessage = document.getElementById("mouseMessage");

hoverButton.addEventListener("mouseenter", () => {
  mouseMessage.textContent = "You are hovering over the button!";
});

hoverButton.addEventListener("mouseleave", () => {
  mouseMessage.textContent = "You left the button.";
});

// Keyboard Events
const keyboardInput = document.getElementById("keyboardInput");
const keyMessage = document.getElementById("keyMessage");

keyboardInput.addEventListener("keydown", (event) => {
  keyMessage.textContent = "Last key pressed: " + event.key;
});
// Form Events
const form = document.getElementById("demoForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // prevents page reload
  formMessage.textContent = "Form submitted successfully!";
});

// Focus & Blur Events
const focusInput = document.getElementById("focusInput");
const focusMessage = document.getElementById("focusMessage");

focusInput.addEventListener("focus", () => {
  focusMessage.textContent = "Input field is focused.";
});

focusInput.addEventListener("blur", () => {
  focusMessage.textContent = "Input field lost focus.";
});

// Event Delegation
const container = documen
