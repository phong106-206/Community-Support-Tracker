/*
 * Handles the submit event of the signup form
 *
 * param e  A reference to the submit event
 * return   True if no validation errors; False if the form has
 *          validation errors
 */
const validate = (e) => {
	hideAllErrors();

	if (formHasErrors()) {
		e.preventDefault();
		return false;
	}

	return true;
};

/*
 * Does all the error checking for the form.
 *
 * return   True if an error was found; False if no errors were found
 */
const formHasErrors = () => {
	let errorFlag = false;

	errorFlag = checkEmptyField("ename", errorFlag);
	errorFlag = checkEmptyField("rname", errorFlag);
	errorFlag = checkEmptyField("email", errorFlag);

	// Validate the email format
	const emailField = document.getElementById("email");
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (!emailRegex.test(emailField.value.trim())) {
		errorFlag = showError(emailField, errorFlag);
	}

	// Validate the role dropdown
	const roles = document.getElementById("roles");

	if (roles.value === "") {
		errorFlag = showError(roles, errorFlag);
	}

	return errorFlag;
};

// Shows an error if a text field is empty
const checkEmptyField = (id, errorFlag) => {
	const textField = document.getElementById(id);

	if (!formFieldHasInput(textField)) {
		return showError(textField, errorFlag);
	}

	return errorFlag;
};

// Displays the error message and focuses the first invalid field
const showError = (field, errorFlag) => {
	document.getElementById(field.id + "-error").style.display = "block";

	if (!errorFlag) {
		field.focus();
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

// Determines if a text field has input
const formFieldHasInput = (fieldElement) => fieldElement.value.trim() !== "";

document.addEventListener("DOMContentLoaded", () => {
	const form = document.getElementById("signup-application-form");

	hideAllErrors();
	form.addEventListener("submit", validate);
	form.addEventListener("reset", resetForm);
});