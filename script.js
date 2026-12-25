// Button click effect
const buttons = document.querySelectorAll("button");
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener(
    "mousedown",
    () => (buttons[i].style.opacity = 0.5),
  );
  buttons[i].addEventListener("mouseup", () => (buttons[i].style.opacity = 1));
}
