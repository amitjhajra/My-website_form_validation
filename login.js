// 1. Get references to the login DOM elements
const loginForm = document.getElementById('login-form');
const email = document.getElementById('email');
const password = document.getElementById('password');

// 2. Add the main event listener for the form submission
loginForm.addEventListener('submit', function (e) {
    // Prevent the form from submitting
    e.preventDefault();
    
    // Validate all inputs
    const isFormValid = validateLoginInputs();

    if (isFormValid) {
        // If all validations pass, show a success message
        alert('Login successful! Redirecting...');
        // In a real app, you would send this to a server
        // and redirect, e.g., window.location.href = 'dashboard.html';
    }
});

// 3. Add real-time validation listeners
email.addEventListener('input', validateLoginEmail);
password.addEventListener('input', validateLoginPassword);

// 4. Helper Functions
function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    small.innerText = message;
}

function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
}

function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// 5. Individual Validator Functions for LOGIN
function validateLoginEmail() {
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

function validateLoginPassword() {
    const passwordValue = password.value.trim();

    if (passwordValue === '') {
        showError(password, 'Password is required');
        return false;
    } else {
        // On a login form, we don't check length.
        // The server will just say "invalid credentials".
        showSuccess(password);
        return true;
    }
}

// 6. Main Validation Function (called on submit)
function validateLoginInputs() {
    // Run all validations and store their boolean (true/false) result
    const isEmailValid = validateLoginEmail();
    const isPasswordValid = validateLoginPassword();

    // Return true ONLY if all of them are true
    return isEmailValid && isPasswordValid;
}