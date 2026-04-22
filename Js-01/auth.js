function register() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (users.find(u => u.email === email)) {
    alert("User already exists");
    return;
  }

  users.push({ username, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  window.location.href = "index.html";
}

function login() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem("isLoggedIn", true);
  localStorage.setItem("currentUser", email);

  window.location.href = "dashboard.html";
}

function checkAuth() {
  if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "index.html";
  }
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}