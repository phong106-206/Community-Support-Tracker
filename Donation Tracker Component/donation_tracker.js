/*
    Donatation Tracker Assignment 5
    December 2, 2026
    Christopher Kuharski
*/

// Create Temp Object

let temporaryObjectLog = {}

// Setup for event listeners

const load = () => {
    hide_all_errors();
    // if (localStorage.getItem("data_mark")) {
    //     document.getElementById("result_list").innerHTML = localStorage.getItem("data_mark")
    //     document.getElementById("clear_button").style.display = "block"
    // }

    document.getElementById("bank_donation_tracker_forms").addEventListener("submit", validate)

    // document.getElementById("bank_donation_tracker_forms").addEventListener("delete_row", resetLine)
    // document.getElementById("delete_row").addEventListener("click", delete_button)
}

// Reset all errors messages on the page.

const hide_all_errors = () => {
    let errorFields = document.getElementsByClassName("error")
    for (const field of errorFields) {
        field.style.display = "none"
    }
}

const formFieldHasInput = (fieldElement) => {

    if (fieldElement.value == null || fieldElement.value.trim() == "") {
        return false;
    }
    return true;

};


// Form Error Validation

const validate = (e) => {
    e.preventDefault();

    hide_all_errors();

    // Determine if the form has errors.

    if (form_has_errors()) {
        console.log("Form submission denied")
        return false;
    }
    


    checkData()


    return true;
}

const processDonation = (charityname, amount, date, comment) => {
    
    let donationLog = {
        charityname: charityname.trim(),
        amount: amount.trim(),
        date: date,
        comment: comment
    }
    return donationLog
}

// Delete line validation

// const resetLine = (e) => {
//     if (confirm("Are you sure you want to remove this donation?")) {
//         hide_all_errors();
//         document.getElementById("charity_name").focus();
//         return true;
//     }

    // Prevent form from resetting
//     e.preventDefault();

//     return false;

// }


const form_has_errors = () => {
    let errorFlag = false

    const requiredTextField = ["charity_name"]

    for (const field of requiredTextField) {
        let textField = document.getElementById(field)

        console.log(textField)

        //Determind if the field has input
        if (!formFieldHasInput(textField)) {

        document.getElementById(field + "_error").style.display = "block"
        if (!errorFlag) {
            textField.focus()
        }
        // Bring up flag indicating there is a validation error for name.
        errorFlag = true
    }
}


    // Regular Expression for validating Donation Date (YYYY-MM-DD)

    let regex_amount = /^\$?(0|[1-9]\d{0,2}(,\d{3})*|[1-9]\d*)(\.\d{2})?$/;

    // Donation Amount

    let donation_amount= document.getElementById("charity_currency_amount")
    let donation_amount_value = donation_amount.value.trim();

    if (!regex_amount.test(donation_amount_value)) {
        document.getElementById("charity_amount_error").style.display = "block"

        // Determine if this is the first error
        if (!errorFlag) {
            donation_amount.focus()
            donation_amount.select()
        }
        errorFlag = true;
    }

    let regex_date = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

    // Donation Date

    let donation_date= document.getElementById("charity_donation_date")
    let donation_date_value = donation_date.value.trim();

    if (!regex_date.test(donation_date_value)) {
        document.getElementById("charity_date_error").style.display = "block"

        // Determine if this is the first error

        if(!errorFlag) {
            donation_date.focus()
            donation_date.select()

        }
        errorFlag = true;
    }


    return errorFlag;


}

const getTemporaryObject = () => {
    return temporaryObjectLog;
}



// Storage Section
// Store in local storage

const checkData = (e) => {

    let charity_name_record = document.getElementById("charity_name").value
    let charity_currency_amount_record = document.getElementById("charity_currency_amount").value
    let charity_donation_date_record = document.getElementById("charity_donation_date").value
    
    let charity_comment_message_record = document.getElementById("charity_comment_message").value

    // Collect



    displayData(
        
        document.getElementById("charity_name").value,
        document.getElementById("charity_currency_amount").value,
        document.getElementById("charity_donation_date").value,
        document.getElementById("charity_comment_message").value,

    )

}

// Saves the table into loca storage.

const saveListData = () => {
    const list = document.getElementById("result_list")
    localStorage.setItem("data_mark", list.innerHTML)
}




// Builds row using DOM methods

const displayData = (charityName, charityCurrencyAmount, charityDonationDate,
    charityCommentMessage) => {

        let tbody = document.getElementById("donation_line_input")

        // Create table element using DOM.

        let newTr = document.createElement("tr")

        let newCharityNameTd = document.createElement("td")
        let newCharityCurrencyAmountTd = document.createElement("td")
        let newCharityDonationDateTd = document.createElement("td")

        let newCharityCommentMessageTd = document.createElement("td")

        let newActionTd = document.createElement("td")

        let deleteBtn = document.createElement("button")
        deleteBtn.type = "button"
        deleteBtn.type = "delete_button"
        deleteBtn.textContent = "Delete"

        deleteBtn.addEventListener("click", () => {
            if (confirm("Are you sure you want to remove this donation?")) {
                newTr.remove()
            }
        })


        // Add the data to the elements.

        newCharityNameTd.textContent = charityName
        newCharityCurrencyAmountTd.textContent = charityCurrencyAmount
        newCharityDonationDateTd.textContent = charityDonationDate

        newCharityCommentMessageTd.textContent = charityCommentMessage

        newActionTd.appendChild(deleteBtn)

        newTr.appendChild(newCharityNameTd)
        newTr.appendChild(newCharityCurrencyAmountTd)
        newTr.appendChild(newCharityDonationDateTd)

        newTr.appendChild(newCharityCommentMessageTd)

        newTr.appendChild(newActionTd)

        tbody.appendChild(newTr)

        document.getElementById("bank_donation_tracker_forms").reset()
        // saveListData()

    }

document.addEventListener("DOMContentLoaded", load);






if (typeof window !== "undefined") {
    module.exports = {
        load,
        getTemporaryObject,
        form_has_errors,
        validate,
        processDonation
    };
}

// temporaryObjectLog = processDonation(
    //     document.getElementById("charity_name").value,
    //     document.getElementById("charity_currency_amount").value,
    //     document.getElementById("charity_donation_date").value,
    //     document.getElementById("charity_comment_message").value,
    // )

    // document.getElementById("bank_donation_tracker_forms").reset()