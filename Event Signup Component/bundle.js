(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
/*
	Community Support Tracker - Event Signup
	December 13, 2026
	Jeremy Fuentes Rivera Ramirez
 */

// Temporary object to store data
let signupData = {};

/*
 * Handles the submit event of the signup form.
 *
 * param: e  A reference to the submit event
 * return:   True if there are no validation errors. False if the form has
 *           validation errors
 */
const validate = (e) => {
	e.preventDefault()
	hideAllErrors();

	if (formHasErrors()) {
		// Irrelevant since it will be cancelled regardless of errors
		// e.preventDefault();
		return false;
	}

	saveSignupData();

	return true;
};

/*
 * Does all the error checking for the form. It shows an error message for
 * each invalid field.
 *
 * return:  True if an error was found. False if no errors were found
 */
const formHasErrors = () => {
	let errorFlag = false;
	const requiredTextFields = ["ename", "rname", "email"];

	// Showing an error for each empty text field
	for (const id of requiredTextFields) {
		if (!formFieldHasInput(document.getElementById(id))) {
			errorFlag = showError(id, errorFlag);
		}
	}

	errorFlag = validateEmail(errorFlag);
	errorFlag = validateRole(errorFlag);

	return errorFlag;
};

/*
 * Validates the email format. It must have "@", "." and some text to
 * look like a regular email(E.g "jeremy@rrc.ca"). If doesn't follow
 * the formart, it shows an email error message.
 *
 * param: errorFlag  True if an error was already found. False otherwise
 * return:           True if an error was found (before or in the email).
 *                   False otherwise
 */
const validateEmail = (errorFlag) => {
	const emailField = document.getElementById("email");
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (!emailRegex.test(emailField.value.trim())) {
		errorFlag = showError("email", errorFlag);
	}

	return errorFlag;
};

/*
 * Validates that a role was chosen in the dropdown menu. It shows the role
 * error message if it still shows "Select a role".
 *
 * param: errorFlag  True if an error was already found. False otherwise
 * return:           True if an error was found (before or in the role).
 *                   False otherwise
 */
const validateRole = (errorFlag) => {
	const roles = document.getElementById("roles");

	if (roles.value === "") {
		errorFlag = showError("roles", errorFlag);
	}

	return errorFlag;
};

/*
 * Displays the error message of a field. It also focuses the field if it is
 * the first error of the form.
 *
 * param: id         The id of the field with the error
 *        errorFlag  True if an error was already found. False otherwise
 * return:           True, because an error was found
 */
const showError = (id, errorFlag) => {
	document.getElementById(id + "-error").style.display = "block";

	if (!errorFlag) {
		document.getElementById(id).focus();
	}

	return true;
};

/*
 * Hides all of the error messages.
 *
 * return:  It does not return a value
 */
const hideAllErrors = () => {
	for (const field of document.getElementsByClassName("error")) {
		field.style.display = "none";
	}
};

/*
 * Handles the reset event of the form. It hides the errors and focuses the
 * event name field.
 *
 * return:  It does not return a value
 */
const resetForm = () => {
	hideAllErrors();
	document.getElementById("ename").focus();
};

/*
 * Determines if a text field has input.
 *
 * param: fieldElement  The input element to check
 * return:              True if the field has text. False if it is empty or
 *                      only has spaces
 */
const formFieldHasInput = (fieldElement) => {
	// Check if the text field has a value
	if (fieldElement.value == null || fieldElement.value.trim() == "") {
		return false;
	}
	return true;
}

/*
 * Gets the saved signups from local storage.
 *
 * return:  An array of signup objects. An empty array if nothing is saved
 */
const loadSignups = () => {
	//	Starting with an empty list
	let signups = [];

	//	Converting the saved text into an array of objects
	if (localStorage.getItem("signups")) {
		signups = JSON.parse(localStorage.getItem("signups"));
	}

	return signups;
};

/*
 * Saves the array of signups into local storage.
 *
 * param: signups  The array of signup objects to save
 * return:         It does not return a value
 */
const saveSignups = (signups) => {
	localStorage.setItem("signups", JSON.stringify(signups));
};

/*
 * Groups the event names of the signups by role.
 *
 * param: signups  The array of signup objects
 * return:         An object with the list of event names of each role
 *                 (E.g { sponsor: ["Food Drive", "Gala"], participant: [],
 *                 organizer: ["Cleanup"], volunteer: [] })
 */
const groupByRole = (signups) => {

	const groups = {sponsor: [], participant: [], organizer: [], volunteer: []};

	for (const signup of signups) {
		groups[signup.role].push(signup.eventName);
	}

	return groups;
};

/*
 * Shows a summary of signups by role in the upcoming events section. Each
 * line has the number of people in the role, and the different events that
 * will occur.
 *
 * param: signups  The array of signup objects
 * return:         It does not return a value
 */
const renderSummary = (signups) => {
	const list = document.getElementById("role-summary")
	const groups = groupByRole(signups)

	//	Clearing the old summary
	list.innerHTML = ""

	//	Adding one line per role
	for (const role in groups) {
		const events = groups[role]
		const newSummaryItem = document.createElement("li")
		newSummaryItem.textContent = `${role} (${events.length})`

		//	Adding the event names only if the role has signups
		if (events.length > 0) {
			newSummaryItem.textContent += `: ${events.join(", ")}`
		}

		list.appendChild(newSummaryItem)
	}
};

/*
 * Redraws the whole table and the summary from the array of signups.
 *
 * param: signups  The array of signup objects
 * return:         It does not return a value
 */
const renderTable = (signups) => {
	//	Clearing the old rows
	document.getElementById("signup-list").innerHTML = ""

	//	Drawing one row per signup, giving each its position in the array
	for (let i = 0; i < signups.length; i++) {
		displayData(signups[i], i)
	}

	//	Updating the summary with the same data
	renderSummary(signups)
};

/*
 * Removes a signup from local storage and updates the table.
 *
 * param: index  The position of the signup in the saved array
 * return:       It does not return a value
 */
const deleteSignup = (index) => {

	let confirmMessage = confirm("Are you sure you want to delete this row?");
	if (confirmMessage) {
		const signups = loadSignups();

		//	Removing one item starting at that position
		signups.splice(index, 1);

		saveSignups(signups);
		renderTable(signups);
	}
};

/*
 * Initializes the page. It hides the errors, loads the saved signups into
 * the table and connects the form events.
 *
 * return:  It does not return a value
 */
const init = () => {
	const form = document.getElementById("signup-application-form");

	hideAllErrors();

	//	Load the saved signups into the table
	renderTable(loadSignups());

	form.addEventListener("submit", validate);
	form.addEventListener("reset", resetForm);
};


/*
 * Builds the signup data object. It removes the extra spaces of the text values.
 *
 * param: eventName           The name of the event
 *        representativeName  The name of the company representative
 *        email               The email of the representative
 *        role                The role chosen in the dropdown menu
 * return:                    An object with eventName, representativeName,
 *                            email and role
 */
const getSignupData = (eventName, representativeName, email, role) => ({
	eventName: eventName.trim(),
	representativeName: representativeName.trim(),
	email: email.trim(),
	role: role
});

/**
 * Create the elements for the data that will stored in them.
 *
 * param: signup  The given signup information
 *        index   The position of the signup in the saved array
 */
const displayData = (signup, index) => {
	//	Getting the id to store the other rows
	let tbody = document.getElementById("signup-list")

	//	Building the row and its tds
	let newTr = document.createElement("tr")
	let newEventTd = document.createElement("td")
	let newNameTd = document.createElement("td")
	let newEmailTd = document.createElement("td")
	let newRoleTd = document.createElement("td")
	let newActionTd = document.createElement("td")

	//	Building the delete button
	let newDeleteButton = document.createElement("button")

	//	Adding the data to the new elements	
	newEventTd.textContent = signup.eventName
	newNameTd.textContent = signup.representativeName
	newEmailTd.textContent = signup.email
	newRoleTd.textContent = signup.role
	newDeleteButton.textContent = "Delete"
	newDeleteButton.type = "button"
	
	// Adding functionality to the "delete" button.
	newDeleteButton.addEventListener("click", function () {
		deleteSignup(index)
	})

	//	Appending the button to its td
	newActionTd.appendChild(newDeleteButton)

	// Appending the table data to the table row
	newTr.appendChild(newEventTd)
	newTr.appendChild(newNameTd)
	newTr.appendChild(newEmailTd)
	newTr.appendChild(newRoleTd)
	newTr.appendChild(newActionTd)


	//	Appending the new tr to the tbody
	tbody.appendChild(newTr)
}

/* 
* Resets the form's inputs because at this point the user data have been validated  
* and current data is not needed.
*/
const resetFields = () => {
	document.getElementById("ename").value = ""
	document.getElementById("rname").value = ""
	document.getElementById("email").value = ""
	document.getElementById("roles").value = ""
	document.getElementById("ename").focus()
}

/*
 * Reads the values from the form fields, stores them in signupData and adds
 * that temporary object to the list of signups saved in local storage.
 *
 * return:  It does not return a value
 */
const saveSignupData = () => {
	signupData = getSignupData(
		document.getElementById("ename").value,
		document.getElementById("rname").value,
		document.getElementById("email").value,
		document.getElementById("roles").value
	);

	//	Adding the temporary object to the saved list
	const signups = loadSignups();
	signups.push(signupData);
	saveSignups(signups);

	//	Displaying the signups in the table and deleting fields from the form.
	renderTable(signups)
	resetFields()
};

// Determining if the script is running in the browser
if (typeof window !== "undefined") {
	document.addEventListener("DOMContentLoaded", init);
}

// Allowing the functions to be accessed by a node module (Jest)
module.exports = { validate, formHasErrors, validateEmail, validateRole, showError, hideAllErrors, resetForm, getSignupData, saveSignupData, formFieldHasInput, init, displayData, resetFields, loadSignups, saveSignups, renderTable, deleteSignup, groupByRole, renderSummary };
},{}]},{},[1]);
