(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
// Temporary data object
let temporaryVolunteerLog = {};

// Volunteer records array
let volunteerLogs = [];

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

    // Add the new record to the array
    volunteerLogs.push(temporaryVolunteerLog);

    // Save records to localStorage
    saveVolunteerLogs();

    // Update the volunteer records table and total table
    displayVolunteerLogs();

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

// Save data to localStorage
const saveVolunteerLogs = () => {
    localStorage.setItem("volunteerLogs", JSON.stringify(volunteerLogs));
}

// Load data from localStorage
const loadVolunteerLogs = () => {
    let saveLogs = localStorage.getItem("volunteerLogs");

    if (saveLogs != null) {
        volunteerLogs = JSON.parse(saveLogs);
    } else {
        volunteerLogs = [];
    }
}

// Calculate total hours
const calculateVolunteerTotal = () => {
    let total = 0;

    for (const log of volunteerLogs) {
        total = total + log.hours;
    }

    return total;
}

// Delete volunteer record
const deleteVolunteerLog = (LogId) => {
    let confirmDelete = confirm("Are you sure you want to delete this volunteer record?");
    
    if (confirmDelete) {
        let updatedLogs = [];

        for (const log of volunteerLogs) {

            if (log.id != LogId) {
                updatedLogs.push(log);
            }
        }

        volunteerLogs = updatedLogs;

        saveVolunteerLogs();
        displayVolunteerLogs();
    }
}

// Display volunteer records
const displayVolunteerLogs = () => {
    let tableBody = document.getElementById("volunteer-table-body");

    tableBody.innerHTML = "";

    // Check whether records exist
    if (volunteerLogs.length == 0) {
        document.getElementById("volunteer-empty").style.display = "block";
    } else {
        document.getElementById("volunteer-empty").style.display = "none";

        // Display each volunteer record 
        for (const log of volunteerLogs) {
            let row = document.createElement("tr");

            // Charity name
            let charityTd = document.createElement("td");
            charityTd.textContent = log.charityName;
            row.appendChild(charityTd);

            // Hours volunteered
            let hoursTd = document.createElement("td");
            hoursTd.textContent = log.hours;
            row.appendChild(hoursTd);

            // Date 
            let dateTd = document.createElement("td");
            dateTd.textContent = log.date;
            row.appendChild(dateTd);

            // Experience rating
            let ratingTd = document.createElement("td");
            ratingTd.textContent = log.rating + " Star(s)";
            row.appendChild(ratingTd);

            // Delete button
            let actionTd = document.createElement("td");
            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.className = "delete-button";
            deleteButton.addEventListener("click", () => {
                deleteVolunteerLog(log.id);
            });
            actionTd.appendChild(deleteButton);
            row.appendChild(actionTd);

            // Add volunteer record to table
            tableBody.appendChild(row);
        }
    }

    // Update total volunteer hours
    document.getElementById("volunteer-total").textContent = calculateVolunteerTotal();
}

// Load saved records
const loadSavedVolunteerLogs = () => {
    loadVolunteerLogs();
    displayVolunteerLogs();
}

document.addEventListener("DOMContentLoaded", () => {

    // STAGE ONE: Set up form validation
    load();

    // STAGE TWO: load saved volunteer records
    loadSavedVolunteerLogs();
})

if (typeof module !== "undefined") {
    module.exports = {
        formHasErrors,
        processVolunteer,
        loadVolunteerLogs,
        calculateVolunteerTotal,
        displayVolunteerLogs,
        deleteVolunteerLog
    };
}
},{}]},{},[1]);
