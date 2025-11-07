# Project Title

Interactive User Registration Form

## Description

In this lab, you will build an interactive user registration form. You’ll apply your knowledge of DOM manipulation, event handling, HTML5 and JavaScript form validation, and localStorage. The form will provide real-time feedback to the user and demonstrate how to handle user input effectively and persist simple data.



## Getting Started

Setup the Project

Create a new folder named interactive-registration-form.

Inside this folder, create the following files:
index.html
styles.css
script.js

Create the basic HTML structure for your registration form in index.html. Include fields for: Username, Email, Password, and Confirm Password. Also, add a submit button. Ensure each input has a corresponding <span> element for error messages.

Add some basic styles in styles.css to make the form presentable and to style the error messages.

Implement the JavaScript
In script.js, implement the core validation logic.
Select all necessary DOM elements (form, inputs, error message spans).

Load saved username: On page load, check if a username is saved in localStorage. If so, pre-fill the username field.

Real-time validation: Add input event listeners to each field.

Check validity using the Constraint Validation API (inputElement.validity).

For the “Confirm Password” field, explicitly check if it matches the “Password” field.

Display appropriate custom error messages in the corresponding <span> elements. Clear messages if valid.

Form submission: Add a submit event listener to the form.
Call event.preventDefault().

Perform a final validation check on all fields.

If all fields are valid:

Display a success message (e.g., an alert or update a status message on the page).

Save the username to localStorage.

Optionally, reset the form.

If any field is invalid, ensure error messages are displayed and focus on the first invalid field.

## Testing and Validation

Test Basic Registration: Fill out all fields with valid data and submit the form. Verify the success message and that the username is saved in localStorage (check your browser’s Developer Tools > Application > Local Storage).

Test Username Validation:
Try submitting with an empty username.
Enter a username that is too short.
Verify error messages appear in real-time as you type (or on blur/submit).

Test Email Validation:
Try submitting with an empty email.
Enter an invalid email format (e.g., “test@”, “test.com”).

Test Password Validation:
Try submitting with an empty password.
Enter a password that is too short.
Enter a password that doesn’t meet the pattern (e.g., all lowercase, no numbers).
Ensure the “Confirm Password” field shows an error if it doesn’t match the password.
Test Local Storage Persistence: After a successful registration, refresh the page. The username field should be pre-filled with the value you entered.
Edge Cases: Think about what happens if a user tries to bypass validation (though client-side validation is mainly for UX, server-side is for security). What happens if localStorage is full or disabled (for this lab, we assume it works, but it’s a real-world consideration)?


## Reflection Questions

1. How did event.preventDefault() help in handling form submission?

The event.preventDefault() method stopped the browser from performing its default form submission, which would have caused a page reload. This allowed me to handle form validation in JavaScript, provide immediate feedback to the user, and save the username to localStorage without losing the input values.


2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?

HTML5 validation attributes (like required, minlength, and type="email") provide a built-in way for browsers to check input validity. They are simple to implement and automatically prevent submission if constraints are not met

JavaScript-based validation allows for custom rules, dynamic error messages, and real-time validation as the user types.

Using both ensures that the form is user-friendly and still enforces basic security and correctness if JavaScript fails or is disabled.

3. Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data? 

-When the user successfully signs up, the username is saved to localStorage using:

localStorage.setItem("username", username.value);

-On page load, I retrieve it with:

const savedUsername = localStorage.getItem("username");
if (savedUsername) username.value = savedUsername;


Limitations:

Data persists even after closing the browser, which could be a security risk if someone else uses the same device.

Storage size is limited (~5–10 MB per domain).

LocalStorage is not secure for sensitive data like passwords because it’s accessible through JavaScript.

4. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?

I created a <span class="error"> under each input to display messages clearly.

Each validation function checks the input value and sets a specific, readable message using setError() when invalid, and clears it with setSuccess() when valid.

Real-time validation updates messages as the user types, ensuring errors are displayed immediately and help guide the user to correct mistakes without waiting until form submission.


## Acknowledgments

https://ps-lms.vercel.app/curriculum/se/412/lesson-5

https://ps-lms.vercel.app/curriculum/se/412/lesson-6

https://www.youtube.com/watch?v=CYlNJpltjMM

https://www.youtube.com/watch?v=GihQAC1I39Q

https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem

