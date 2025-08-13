document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (!username || !password) {
    errorMsg.textContent = "Please fill in all fields.";
    return;
  }

  // Simulate login (replace with real auth logic or API)
  if (username === "admin" && password === "admin123") {
    alert("Login successful!");
    errorMsg.textContent = "";
    // Redirect or proceed to dashboard
  } else {
    errorMsg.textContent = "Invalid credentials.";
  }
});

// Toggle password visibility
document.getElementById("togglePassword").addEventListener("click", function () {
  const passwordInput = document.getElementById("password");
  const type = passwordInput.getAttribute("type");

  passwordInput.setAttribute("type", type === "password" ? "text" : "password");
});
