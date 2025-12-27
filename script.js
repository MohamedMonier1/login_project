// تسجيل الدخول
function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  let user = accounts.find(acc => acc.username === username && acc.password === password);

  if (user) {
    localStorage.setItem("loggedIn", username);
    window.location.href = "home.html";
  } else {
    alert("Wrong username or password ❌");
  }
}

// تسجيل حساب جديد
function register() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Please enter username and password");
    return;
  }

  let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  let exists = accounts.find(acc => acc.username === username);
  if (exists) {
    alert("Username already exists ❌");
    return;
  }

  accounts.push({username, password});
  localStorage.setItem("accounts", JSON.stringify(accounts));

  alert("Account registered successfully ✅");
}

// التحقق عند تحميل الصفحة
window.onload = function() {
  let loggedIn = localStorage.getItem("loggedIn");
  if (loggedIn && window.location.pathname.endsWith("index.html")) {
    window.location.href = "home.html";
  }
}
