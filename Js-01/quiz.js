quizData.sort(() => Math.random() - 0.5);
let current = 0;
let score = 0;
let answered = false;

const funnyMessages = [
  "🔥 Genius!",
  "😂 Lucky guess!",
  "😎 Pro level!",
  "🤯 Brain blast!",
  "😜 Not bad!",
  "💀 Oops wrong!",
  "🤣 Try again bro!",
  "😵 That hurt!"
];

function showMessage(isCorrect) {
  const msg = document.createElement("p");
  msg.style.textAlign = "center";

  if (isCorrect) {
    msg.innerText = funnyMessages[Math.floor(Math.random() * 5)];
  } else {
    msg.innerText = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
  }

  document.getElementById("options").appendChild(msg);
}

function loadQuestion() {
  answered = false;
  const q = quizData[current];

  document.getElementById("question").innerText = q.question;
  document.getElementById("progress").innerText =
    `Question ${current + 1}/${quizData.length}`;

  document.getElementById("progressFill").style.width =
    (current / quizData.length) * 100 + "%";

  const optDiv = document.getElementById("options");
  optDiv.innerHTML = "";

  document.getElementById("nextBtn").disabled = true;

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;

btn.onclick = () => {
  if (answered) return;
  answered = true;

  if (opt === q.correct) {
    btn.classList.add("correct");
    score++;
    showMessage(true);
  } else {
    btn.classList.add("wrong");
    showMessage(false);
  }

  document.getElementById("nextBtn").disabled = false;
};

    optDiv.appendChild(btn);
  });
}

function nextQuestion() {
  current++;
  if (current < quizData.length) {
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    window.location.href = "result.html";
  }
}

loadQuestion();