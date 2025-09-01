document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".toggle-password");
  const password = document.querySelector("input[type='password']");

  if (toggle && password) {
    toggle.addEventListener("click", () => {
      const type = password.type === "password" ? "text" : "password";
      password.type = type;
    });
  }

  const form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Login successful!");
      window.location.href = "dashboard.html";
    });
  }

  // 🌙 Toggle Dark Mode
  const toggleButton = document.getElementById("toggle-mode");
  if (toggleButton) {
    toggleButton.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
    toggleButton.textContent = document.body.classList.contains("dark-mode") ? "☀" : "☾";
    });
  }
});
