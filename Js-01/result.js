const score = localStorage.getItem("score");
document.getElementById("result").innerText =
  score + " / " + quizData.length;

function restart() {
  window.location.href = "dashboard.html";
}