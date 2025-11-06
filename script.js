// 1. Get references to all the DOM elements
const form = document.getElementById('signup-form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const passwordConfirm = document.getElementById('password-confirm');

// 2. Add the main event listener for the form submission
form.addEventListener('submit', function (e) {
    // Prevent the form from submitting
    e.preventDefault();
    
    // Validate all inputs
    const isFormValid = validateInputs();

    if (isFormValid) {
        // If all validations pass, show a success message
        alert('Form submitted successfully!');
        // In a real app, you would send this data to a server
        // e.g., sendDataToServer();
    }
});

// 3. Add real-time validation listeners
// These listeners call the validation function as the user types
username.addEventListener('input', validateUsername);
email.addEventListener('input', validateEmail);
password.addEventListener('input', validatePassword);
passwordConfirm.addEventListener('input', validatePasswordConfirm);


// 4. Helper Functions
function showError(input, message) {
    // Get the parent .form-control div
    const formControl = input.parentElement;
    // Set its class to 'form-control error'
    formControl.className = 'form-control error';
    // Find the <small> tag and set its text
    const small = formControl.querySelector('small');
    small.innerText = message;
}

function showSuccess(input) {
    // Get the parent .form-control div
    const formControl = input.parentElement;
    // Set its class to 'form-control success'
    formControl.className = 'form-control success';
}

function isValidEmail(email) {
    // A simple regex for email validation
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// 5. Individual Validator Functions
// Each function checks one input and returns true or false

function validateUsername() {
    const usernameValue = username.value.trim();
    
    if (usernameValue === '') {
        showError(username, 'Username is required');
        return false;
    } else if (usernameValue.length < 5) {
        showError(username, 'Username must be at least 5 characters');
        return false;
    } else {
        showSuccess(username);
        return true;
    }
}

function validateEmail() {
    const emailValue = email.value.trim();

    if (emailValue === '') {
        showError(email, 'Email is required');
        return false;
    } else if (!isValidEmail(emailValue)) {
        showError(email, 'Provide a valid email address');
        return false;
    } else {
        showSuccess(email);
        return true;
    }
}

function validatePassword() {
    const passwordValue = password.value.trim();

    if (passwordValue === '') {
        showError(password, 'Password is required');
        return false;
    } else if (passwordValue.length < 8) {
        showError(password, 'Password must be at least 8 characters');
        return false;
    } else {
        showSuccess(password);
        return true;
    }
}

function validatePasswordConfirm() {
    const passwordConfirmValue = passwordConfirm.value.trim();
    const passwordValue = password.value.trim();

    if (passwordConfirmValue === '') {
        showError(passwordConfirm, 'Please confirm your password');
        return false;
    } else if (passwordConfirmValue !== passwordValue) {
        showError(passwordConfirm, 'Passwords do not match');
        return false;
    } else {
        showSuccess(passwordConfirm);
        return true;
    }
}

// 6. Main Validation Function (called on submit)
// This function runs all individual validators
function validateInputs() {
    // Run all validations and store their boolean (true/false) result
    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isPasswordConfirmValid = validatePasswordConfirm();

    // Return true ONLY if all of them are true
    return isUsernameValid && 
           isEmailValid && 
           isPasswordValid && 
           isPasswordConfirmValid;
}