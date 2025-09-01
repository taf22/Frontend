document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Account created successfully!");
      window.location.href = "index.html";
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
