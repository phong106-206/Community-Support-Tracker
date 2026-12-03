/*
    Donatation Tracker Assignment 5
    December 2, 2026
    Christopher Kuharski
*/

// Setup for event listeners


// const load = () => {}



// Clear row of data

const delete_button = () => {
    document.getElementById("button").innerHTML = ""
    localStorage.removeItem("data_mark")
    document.getElementById("delete_row").style.display = "none"
}


// Reset all errors messages on the page.

const hide_all_errors = () => {
    let errorFields = document.getElementsByClassName("error")
    for (const field of errorFields) {
        field.style.display = "none"
    }
}




// Form Error Validation

const validate = (e) => {
    console.log("Form submissions denied.")
    e.preventDefault();

    hide_all_errors();

    // Determine if the form has errors.

    if (form_has_errors()) {

        return false;
    }
    console.log("Validation Pass")
    
    // Run data collection and table writing function

    checkData();

    return false;
}

// Delete line validation


const resetLine = (e) => {
    if (confirm("Are you sure you want to remove this donation?")) {
        hide_all_errors();
        document.getElementById("charity_name").focus();
        return true;
    }

    // Prevent form from resetting
    e.preventDefault();

    return false;

}


const donation_name_form_has_error = () => {
    let errorFlag = false

    const requiredTextField = ["charity_name"]

    for (const field of requiredTestField) {
        document.getElementById(field + "_error").style.display = "block"
        if (!errorFlag) {
            requiredTextField.focus()
        }
        // Bring up flag indicating there is a validation error for name.
        errorFlag = true
    }



    // Regular Expression for validating Donation Date (YYYY-MM-DD)

    let regex_date = new RegExp("^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$");

    // Donation Date

    let date_birth= document.getElementById("charity_donation_date")
    let date_birth_value = date_birth.ariaValueMax.trim();

    if (!regex_date_birth.test(date_birth_value)) {
        document.getElementById("donation_charity_date_error").style.display = "block"

        // Determine if this is the first error

        if(!errorFlag) {
            date_birth.focus()
            date_birth.select()

        }
        errorFlag = true;
    }


    let regex_amount = new RegExp("^\$?(0|[1-9]\d{0,2}(,\d{3})*|[1-9]\d*)(\.\d{2})?$");

    // Donation Amount

    let donation_amount= document.getElementById("charity_currency_amount")
    let donation_amount_value = donation_amount.value.trim();

    if (!regex_date_birth.test(donation_amount_value)) {
        document.getElementById("donation_charity_error").style.display = "block"

        // Determine if this is the first error
        if (!errorFlag) {
            date_birth.focus()
            date_birth.select()
        }
        errorFlag = true;
    }




}