// Temporary data object
let temporaryVolunteerLog = {};

// Load function
const load = () => {

}

// Validate form function
const validate = (e) => {
    e.preventDefault();
}

// Form validation
const formHasErrors = () => {

}

// Check required field function
const formFieldHasInput = (fieldElement) => {

    if (
        fieldElement.value == null || fieldElement.value.trim() == ""
    ) {
        return false;
    }

    return true;
}

// Show error messages function
const showError = (errorId, message) => {
    document.getElementById(errorId).textContent = message;
    document.getElementById(errorId).style.display = "block";
}

// Hide error messages function
const hideAllErrors = () => {
    let errorFields = document.getElementsByClassName("error");

    for (const field of errorFields)  {
        field.style.display = "none";
        field.textContent = "";
    }
}