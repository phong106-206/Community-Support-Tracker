(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
// Temporary object to store data
let signupData = {};

/*
 * Handles the submit event of the signup form
 *
 * param e  A reference to the submit event
 * return   True if no validation errors; False if the form has
 *          validation errors
 */
const validate = (e) => {
	e.preventDefault()
	hideAllErrors();

	if (formHasErrors()) {
		e.preventDefault();
		return false;
	}

	signupData = getSignupData(
		document.getElementById("ename").value,
		document.getElementById("rname").value,
		document.getElementById("email").value,
		document.getElementById("roles").value
	);
	// printing out the sign up data.
	console.log(signupData);
	return true;
};

/*
 * Does all the error checking for the form.
 *
 * return   True if an error was found; False if no errors were found
 */
const formHasErrors = () => {
	let errorFlag = false;
	const requiredTextFields = ["ename", "rname", "email"];

	// Show an error for each empty text field
	for (const id of requiredTextFields) {
		if (!formFieldHasInput(document.getElementById(id))) {
			errorFlag = showError(id, errorFlag);
		}
	}

	// Validate the email format (only if the field is not empty)
	const emailField = document.getElementById("email");
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (formFieldHasInput(emailField) && !emailRegex.test(emailField.value.trim())) {
		errorFlag = showError("email", errorFlag);
	}

	// Validate the role dropdown
	const roles = document.getElementById("roles");

	if (roles.value === "") {
		errorFlag = showError("roles", errorFlag);
	}

	return errorFlag;
};

// Displays the error message and focuses the first invalid field
const showError = (id, errorFlag) => {
	document.getElementById(id + "-error").style.display = "block";

	if (!errorFlag) {
		document.getElementById(id).focus();
	}

	return true;
};

// Hides all of the error messages
const hideAllErrors = () => {
	for (const field of document.getElementsByClassName("error")) {
		field.style.display = "none";
	}
};

// Handles the reset event for the form
const resetForm = () => {
	hideAllErrors();
	document.getElementById("ename").focus();
};

const getSignupData = (eventName, representativeName, email, role) => ({
	eventName: eventName.trim(),
	representativeName: representativeName.trim(),
	email: email.trim(),
	role: role
});

// Determines if a text field has input
const formFieldHasInput = (fieldElement) => fieldElement.value.trim() !== "";


/*
 * Initializes the page: hides the errors and wires up the form events.
 */
const init = () => {
	const form = document.getElementById("signup-application-form");

	hideAllErrors();
	form.addEventListener("submit", validate);
	form.addEventListener("reset", resetForm);
};

// Determine if the script is running in the browser
if (typeof window !== "undefined") {
	document.addEventListener("DOMContentLoaded", init);
}

// Allows the functions to be accessed by a node module (Jest).
	module.exports = { validate, formHasErrors, showError, hideAllErrors, resetForm, getSignupData, formFieldHasInput, init};
},{}]},{},[1]);
