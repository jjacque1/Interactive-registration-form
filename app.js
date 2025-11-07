// ---------------- Grab elements ----------------
const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");

// ---------------- Load saved username from localStorage ----------------
window.addEventListener("DOMContentLoaded", () => {
  const savedUsername = localStorage.getItem("username");
  if (savedUsername) {
    username.value = savedUsername;
  }
});

// ---------------- Real-time validation ----------------
username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmail);
password.addEventListener("input", () => {
  validatePassword();
  validateConfirmPassword(); // ensure confirm password updates in real-time
});
password2.addEventListener("input", validateConfirmPassword);

// ---------------- Submit form ----------------
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Run validation functions synchronously and get results
  const usernameValid = validateUsername();
  const emailValid = validateEmail();
  const passwordValid = validatePassword();
  const confirmValid = validateConfirmPassword();

  const allValid = usernameValid && emailValid && passwordValid && confirmValid;

  if (allValid) {
    alert("Sign up successful!");
    localStorage.setItem("username", username.value); // save username reliably

    form.reset();

    // Clear all success/error classes after reset
    document.querySelectorAll(".input-control").forEach((control) => {
      control.classList.remove("success", "error");
      control.querySelector(".error").innerText = "";
    });

    username.focus(); // focus on first field
  } else {
    // Focus the first invalid input
    const firstErrorInput = document.querySelector(
      ".input-control.error input"
    );
    if (firstErrorInput) firstErrorInput.focus();
  }
});

// ---------------- Validation functions ----------------

// Validate username and return true/false
function validateUsername() {
  const value = username.value.trim();
  if (value === "") {
    setError(username, "Username is required!");
    return false;
  } else if (value.length < 6) {
    setError(username, "Username must be at least 6 characters");
    return false;
  } else {
    setSuccess(username);
    return true;
  }
}

// Validate email and return true/false
function validateEmail() {
  const value = email.value.trim();
  if (value === "") {
    setError(email, "Email is required!");
    return false;
  } else if (!isValidEmail(value)) {
    setError(email, "Please enter a valid email address");
    return false;
  } else {
    setSuccess(email);
    return true;
  }
}

// Validate password and return true/false
function validatePassword() {
  const value = password.value.trim();
  if (value === "") {
    setError(password, "Password is required");
    return false;
  } else if (value.length < 8) {
    setError(password, "Password must be at least 8 characters");
    return false;
  } else {
    setSuccess(password);
    return true;
  }
}

// Validate confirm password and return true/false
function validateConfirmPassword() {
  const passwordValue = password.value.trim();
  const confirmValue = password2.value.trim();

  if (confirmValue === "") {
    setError(password2, "Please confirm your password");
    return false;
  } else if (confirmValue !== passwordValue) {
    setError(password2, "Passwords don't match");
    return false;
  } else {
    setSuccess(password2);
    return true;
  }
}

// ---------------- Helper functions ----------------
const setError = (element, message) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error");
  errorDisplay.innerText = message;
  inputControl.classList.add("error");
  inputControl.classList.remove("success");
};

const setSuccess = (element) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error");
  errorDisplay.innerText = "";
  inputControl.classList.add("success");
  inputControl.classList.remove("error");
};

// Validate email format using regex
const isValidEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};
