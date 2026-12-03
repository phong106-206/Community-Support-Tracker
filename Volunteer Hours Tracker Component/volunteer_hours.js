let temporaryVolunteerLog = {};

const load = () => {

}

const validate = (e) => {
    e.preventDefault();
}

const formFieldHasInput = (fieldElement) => {

    if (
        fieldElement.value == null || fieldElement.value.trim() == ""
    ) {
        return false;
    }

    return true;
}

const showError = (errorId, message) => {
    document.getElementById(errorId).textContent = message;
    document.getElementById(errorId).style.display = "block";
}