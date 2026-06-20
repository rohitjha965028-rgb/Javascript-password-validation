const passwordInput = document.querySelector(".password-field input");
const eyeIcon = document.querySelector(".eye-icon");
const circleIcons = document.querySelectorAll(".circle-icon");

const ICONS = {
  check: "https://kshitizrohilla.github.io/javascript-password-validation/icons/check-solid.svg",
  circle: "https://kshitizrohilla.github.io/javascript-password-validation/icons/circle-solid.svg",
  eye: "https://kshitizrohilla.github.io/javascript-password-validation/icons/eye-solid.svg",
  eyeSlash: "https://kshitizrohilla.github.io/javascript-password-validation/icons/eye-slash-solid.svg"
};

passwordInput.addEventListener("keyup", function() {
  const password = this.value;

  const toggleIcon = (index, condition) => {
    circleIcons[index].src = condition ? ICONS.check : ICONS.circle;
  };

  toggleIcon(0, password.length >= 8);
  toggleIcon(1, /[a-z]/.test(password));
  toggleIcon(2, /[A-Z]/.test(password));
  toggleIcon(3, /[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\\/`~]/.test(password));
  toggleIcon(4, /[0-9]/.test(password));
});

eyeIcon.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  eyeIcon.src = isPassword ? ICONS.eyeSlash : ICONS.eye;
});