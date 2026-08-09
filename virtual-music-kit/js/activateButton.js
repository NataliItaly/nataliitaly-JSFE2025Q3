export default function activateButton(button) {
  button.classList.add("active");
  setTimeout(() => button.classList.remove("active"), 500);
}