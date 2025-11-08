// ---------------- Grab elements ----------------                                                                                          
const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");

// ---------------- Load saved username from localStorage ----------------                                                                      
window.addEventListener("DOMContentLoaded", () => { // Run when the page finishes loading
  const savedUsername = localStorage.getItem("username");// Get saved username from localStorage
  if (savedUsername) {// If a username exists
    username.value = savedUsername;// Pre-fill the username field
  }
});



// ---------------- Real-time validation ----------------
username.addEventListener("input", validateUsername);// Validate username as user types
email.addEventListener("input", validateEmail);// Validate email as user types
password.addEventListener("input", () => {// On password input
  validatePassword();// Validate password
  validateConfirmPassword(); // Re-validate confirm password to keep it in sync
});
password2.addEventListener("input", validateConfirmPassword);// Validate confirm password as user types



// ---------------- Submit form ----------------
form.addEventListener("submit", (event) => {
  event.preventDefault();// Prevent the default form submission

  // Run validation functions synchronously and get results
  const usernameValid = validateUsername();
  const emailValid = validateEmail();
  const passwordValid = validatePassword();
  const confirmValid = validateConfirmPassword();

  const allValid = usernameValid && emailValid && passwordValid && confirmValid;// Check if all fields are valid

  if (allValid) {// If all validations pass
    alert("Sign up successful!");// Show success message
    localStorage.setItem("username", username.value); // Save username to localStorage

    form.reset();// Clear all input fields

   // Remove success/error styling and messages after reset
    document.querySelectorAll(".input-control").forEach((control) => {
      control.classList.remove("success", "error");// Remove classes
      control.querySelector(".error").innerText = ""; // Clear error text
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
  const value = username.value.trim();// Remove whitespace
  if (value === "") {// If empty
    setError(username, "Username is required!");// Show error
    return false;
  } else if (value.length < 6) {// If less than 6 characters
    setError(username, "Username must be at least 6 characters"); // Show error
    return false;
  } else {// Valid username
    setSuccess(username); // Show success
    return true;
  }
}


// Validate email and return true/false
function validateEmail() {
  const value = email.value.trim();// Remove whitespace
  if (value === "") { // If empty
    setError(email, "Email is required!");// Show error
    return false;
  } else if (!isValidEmail(value)) {// If invalid email format
    setError(email, "Please enter a valid email address"); // Show error
    return false;
  } else {// Valid email
    setSuccess(email); // Show success
    return true;
  }
}


// Validate password and return true/false
function validatePassword() {
  const value = password.value.trim(); // Remove whitespace
  if (value === "") {// If empty
    setError(password, "Password is required");// Show error
    return false;
  } else if (value.length < 8) {// If less than 8 characters
    setError(password, "Password must be at least 8 characters");// Show error
    return false;
  } else {// Valid password
    setSuccess(password);// Show success
    return true;
  }
}


// Validate confirm password and return true/false
function validateConfirmPassword() {
  const passwordValue = password.value.trim();// Get password
  const confirmValue = password2.value.trim();// Get confirm password

  if (confirmValue === "") {// If empty
    setError(password2, "Please confirm your password");// Show error
    return false;
  } else if (confirmValue !== passwordValue) {// If does not match
    setError(password2, "Passwords don't match"); // Show error
    return false;
  } else { // Valid confirm password
    setSuccess(password2); // Show success
    return true;
  }
}


// ---------------- Helper functions ----------------
const setError = (element, message) => {
  const inputControl = element.parentElement;// Get parent div with class input-control
  const errorDisplay = inputControl.querySelector(".error");// Get the span for error message
  errorDisplay.innerText = message;// Set error message
  inputControl.classList.add("error");// Add error class
  inputControl.classList.remove("success");// Remove success class
};

const setSuccess = (element) => {
  const inputControl = element.parentElement;// Get parent div
  const errorDisplay = inputControl.querySelector(".error");// Get the error span
  errorDisplay.innerText = "";// Clear error message
  inputControl.classList.add("success"); // Add success class
  inputControl.classList.remove("error"); // Remove error class
};

// Validate email format using regex
const isValidEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/; //Random email regex from a youtuber listed in the Ackowledgement section of the README.me
  return re.test(String(email).toLowerCase());// Test email against regex
};
