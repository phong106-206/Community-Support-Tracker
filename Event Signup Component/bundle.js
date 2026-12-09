(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
/*
	Community Support Tracker - Event Signup
	December 8, 2026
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
 * Initializes the page. It hides the errors and connects the form events.
 *
 * return:  It does not return a value
 */
const init = () => {
	const form = document.getElementById("signup-application-form");

	hideAllErrors();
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

/*
 * Reads the values from the form fields and stores them in signupData.
 *
 * return:  It does not return a value
 */
const saveSignupData = () => {
	let signupData = getSignupData(
		document.getElementById("ename").value,
		document.getElementById("rname").value,
		document.getElementById("email").value,
		document.getElementById("roles").value
	);
	// Printing out the signup data
	console.log(signupData);
};

// Determining if the script is running in the browser
if (typeof window !== "undefined") {
	document.addEventListener("DOMContentLoaded", init);
}

// Allowing the functions to be accessed by a node module (Jest)
module.exports = { validate, formHasErrors, validateEmail, validateRole, showError, hideAllErrors, resetForm, getSignupData, saveSignupData, formFieldHasInput, init };
},{}]},{},[1]);
