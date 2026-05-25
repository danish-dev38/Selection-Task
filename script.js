const toggleBtn = document.getElementById("darkToggle");

toggleBtn.addEventListener("click", () => {
  const body = document.body;


  body.classList.toggle("dark-mode");


  if (body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "☀️ Light Mode";
  } else {
    toggleBtn.textContent = "🌙 Dark Mode";
  }
});