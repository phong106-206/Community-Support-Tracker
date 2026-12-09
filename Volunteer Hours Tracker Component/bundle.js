(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
// Temporary data object
let temporaryVolunteerLog = {};

// Load function
const load = () => {
    hideAllErrors();
    document.getElementById("volunteer-form").addEventListener("submit", validate);
}

// Validate form function
const validate = (e) => {
    e.preventDefault();

    hideAllErrors();

    // Check if the form contains errors
    if (formHasErrors()) {
        return false;
    }

    // Create a temporary volunteer object
    temporaryVolunteerLog = processVolunteer(
        document.getElementById("volunteer-charity").value,
        document.getElementById("volunteer-hours").value,
        document.getElementById("volunteer-date").value,
        document.getElementById("experience-rating").value
    );

    // Clear the form
    document.getElementById("volunteer-form").reset();

    hideAllErrors();

    document.getElementById("volunteer-charity").focus();

    return true;
}

// Process volunteer data
const processVolunteer = (charityName, hours, date, rating) => {

    let volunteerLog = {
        id: Date.now(),
        charityName: charityName.trim(),
        hours: Number(hours),
        date: date,
        rating: Number(rating)
    }
    return volunteerLog;
}

// Form validation
const formHasErrors = () => {
    let errorFlag = false;

    // List of required fields
    const requiredFields = [
        "volunteer-charity",
        "volunteer-hours",
        "volunteer-date",
        "experience-rating"
    ];

    // Check all required fields
    for (const field of requiredFields) {

        let input = document.getElementById(field);

        if (!formFieldHasInput(input)) {

            if (field == "volunteer-charity") {
                showError("charity-error", "Please enter the charity name");
            } else if (field == "volunteer-hours") {
                showError("hours-error", "Please enter the volunteer hours");
            } else if (field == "volunteer-date") {
                showError("date-error", "Please select the volunteer date");
            } else if (field == "experience-rating") {
                showError("rating-error", "Please select your experience rating");
            }

            // Focus on the first field with an error
            if (!errorFlag) {
                input.focus();
            }
            errorFlag = true;
        }
    }

    // Check charity name
    let charityName = document.getElementById("volunteer-charity").value;

    if (charityName != "" && charityName.trim() == "") {
        showError("charity-error", "Charity name cannot contain only spaces");

        if (!errorFlag) {
            document.getElementById("volunteer-charity").focus();
        }
        errorFlag = true;
    }

    // Check volunteer hours
    let hours = document.getElementById("volunteer-hours").value;

    if (hours != "") {
        if (isNaN(Number(hours)) ||
            !isFinite(Number(hours)) ||
            Number(hours) <= 0
        ) {
            showError("hours-error", "Hours must be a valid number greater than 0");

            if (!errorFlag) {
                document.getElementById("volunteer-hours").focus();
            }
            errorFlag = true;
        }
    }

    // Check experience rating.
    let rating = document.getElementById("experience-rating").value;

    if (rating != "") {

        if (isNaN(Number(rating)) ||
            Number(rating) < 1 ||
            Number(rating) > 5 ||
            Number(rating) % 1 != 0
        ) {
            showError("rating-error", "Experience rating must be a whole number from 1 to 5");

            if (!errorFlag) {
                document.getElementById("experience-rating").focus();
            }
            errorFlag = true;
        }
    }

    return errorFlag;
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

document.addEventListener("DOMContentLoaded", () => {

    // STAGE ONE: Set up form validation
    load();
})

if (typeof module !== "undefined") {
    module.exports = {
        formHasErrors,
        processVolunteer
    };
}
},{}]},{},[1]);
