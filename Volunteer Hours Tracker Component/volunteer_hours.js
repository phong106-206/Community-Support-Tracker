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