function loadDashboard() {
  checkAuth();
  const email = localStorage.getItem("currentUser");
  document.getElementById("welcome").innerText = "Welcome " + email;
}

function startQuiz() {
  window.location.href = "quiz.html";
}