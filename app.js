// Grab elements
const form = document.getElementById("form"); // Gets the form element

const username = document.getElementById("username"); // Gets the username input

const email = document.getElementById("email"); // Gets the email input

const password = document.getElementById("password"); // Gets the password input

const password2 = document.getElementById("password2"); // Gets the confirm password input

// Listen for the form being submitted

form.addEventListener("submit", (event) => {
  event.preventDefault(); // Stops the form from submitting automatically

  validateInputs(); // Calls the function to check all input values
});

// -------------Function to show an error message under an input field----------------------

const setError = (element, message) => {
  const inputControl = element.parentElement; // Gets the parent div of the input
  const errorDisplay = inputControl.querySelector(".error"); // Finds the element with the class "error"

  errorDisplay.innerText = message; // Shows the error message text
  inputControl.classList.add("error"); // Adds an "error" CSS class for styling (like red border)
  inputControl.classList.remove("success"); // Removes the "success" class if it was there
};

// ------------------Function to show success (no error)-------------

const setSuccess = (element) => {
  const inputControl = element.parentElement; // Gets the parent div of the input
  const errorDisplay = inputControl.querySelector(".error"); // Finds the element with the class "error"

  errorDisplay.innerText = ""; // Clears any previous error message
  inputControl.classList.add("success"); // Adds a "success" CSS class (green border)
  inputControl.classList.remove("error"); // Removes the "error" class if it was there
};

// ------Function to check if the email format is valid using Regular Expression (RegEx)--------

const isValidEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  return re.test(String(email).toLowerCase()); // Tests the email string and returns true if it matches the pattern
};

// ----------Function that checks all inputs and applies error or success messages----------------

const validateInputs = () => {
  // Remove extra spaces from input values
  const usernameValue = username.value.trim();
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();
  const password2Value = password2.value.trim();

  // --- Username Validation ---

  if (usernameValue === "") {
    setError(username, "Username is required!"); // If empty, show error
  } else if (usernameValue.length < 6) {
    setError(username, "Username must be at least 6 character"); // If too short, show error
  } else {
    setSuccess(username); // Otherwise, show success
  }

  // --- Email Validation ---

  if (emailValue === "") {
    setError(email, "Email is required!"); // If empty, show error
  } else if (!isValidEmail(emailValue)) {
    setError(email, "Please enter a valid email address"); // If format is invalid, show error
  } else {
    setSuccess(email); // Otherwise, show success
  }

  // --- Password Validation ---

  if (passwordValue === "") {
    setError(password, "Password is required"); // If empty, show error
  } else if (passwordValue.length < 8) {
    setError(password, "Password must be at least 8 character."); // If too short, show error
  } else {
    setSuccess(password); // Otherwise, show success
  }

  // --- Confirm Password Validation ---

  if (password2Value === "") {
    setError(password2, "Please confirm your password"); // If empty, show error
  } else if (password2Value !== passwordValue) {
    setError(password2, "Password doesn't match"); // If passwords don't match, show error
  } else {
    setSuccess(password2); // Otherwise, show success
  }
};
