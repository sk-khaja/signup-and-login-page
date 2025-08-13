document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const errorMsg = document.getElementById("errorMsg");

  // Basic validation
  if (!name || !email || !password || !confirmPassword) {
    errorMsg.textContent = "Please fill in all fields.";
    return;
  }

  // Email format check
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    errorMsg.textContent = "Please enter a valid email.";
    return;
  }

  // Password match
  if (password !== confirmPassword) {
    errorMsg.textContent = "Passwords do not match.";
    return;
  }

  // All good
  errorMsg.textContent = "";
  alert("Account created successfully!");

  // Reset form
  document.getElementById("signupForm").reset();
});

// Toggle password visibility
document.getElementById("togglePassword").addEventListener("click", function () {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
});

document.getElementById("toggleConfirmPassword").addEventListener("click", function () {
  const confirmPass = document.getElementById("confirmPassword");
  confirmPass.type = confirmPass.type === "password" ? "text" : "password";
});
