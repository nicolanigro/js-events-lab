// Mouse Events
const hoverButton = document.getElementById("hoverButton");
const mouseMessage = document.getElementById("mouseMessage");

hoverButton.addEventListener("mouseenter", () => {
  mouseMessage.textContent = "You are hovering over the button!";
});

hoverButton.addEventListener("mouseleave", () => {
  mouseMessage.textContent = "You left the button.";
});
