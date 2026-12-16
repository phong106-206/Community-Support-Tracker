(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
/*
    Donatation Tracker Assignment 5
    December 2, 2026
    Christopher Kuharski
*/


// Create Temp Object

let temporaryObjectLog = {}

let donations = []

// Setup for event listeners

const load = () => {
    hide_all_errors();

    if (localStorage.getItem("donations")) {
        donations = JSON.parse(localStorage.getItem("donations"));
        for (const donation of donations) {
            displayData(donation)
        }
        
        document.getElementById("charity_total_amount_donated").textContent = calculate();
    
    }
    document.getElementById("bank_donation_tracker_forms").addEventListener("submit", validate)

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
    if (e) {
    e.preventDefault();
    }

    hide_all_errors();

    // Determine if the form has errors.

    if (form_has_errors()) {
        console.log("Form submission denied")
        return false;
    }
    
        temporaryObjectLog = processDonation(
        document.getElementById("charity_name").value,
        document.getElementById("charity_currency_amount").value,
        document.getElementById("charity_donation_date").value,
        document.getElementById("charity_comment_message").value,
    )

    checkData()
    document.getElementById("bank_donation_tracker_forms").reset()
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

    // Regular Expression for validating Donation Amount
    // No $ or , required.

    let regex_amount = /^\d+(\.\d{1,2})?$/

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

    // Regular Expression for validating Donation Date (DD-MM-YYYY)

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

// Storage Section
// Store in local storage

const checkData = (e) => {

    donations.push(temporaryObjectLog);
    displayData(temporaryObjectLog);

    document.getElementById("charity_total_amount_donated").textContent = calculate();
    localStorage.setItem("donations", JSON.stringify(donations));
}

const calculate = () => {
    let total = 0;

    for (const item of donations) {
        total = total +  Number(item.amount)
    }

    return "$" + total.toFixed(2)
}


// Builds row using DOM methods


const displayData = (donation) => {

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
        deleteBtn.textContent = "Delete"

        deleteBtn.addEventListener("click", () => {
            if (confirm("Are you sure you want to remove this donation?")) {
                let updatedDonations = [];
                
                for (let i = 0; i < donations.length; i++) {
                    if (donations[i] === donation) {
                        updatedDonations.push(donations[i])
                    }
                }
                donations = updatedDonations
                newTr.remove()

                document.getElementById("charity_total_amount_donated").textContent = calculate();
                localStorage.setItem("donations", JSON.stringify(donations));
            }
        })


        // Add the data to the elements.

        newCharityNameTd.textContent = donation.charityname
        newCharityCurrencyAmountTd.textContent = "$" + donation.amount
        newCharityDonationDateTd.textContent = donation.date
        newCharityCommentMessageTd.textContent = donation.comment

        newActionTd.appendChild(deleteBtn)

        newTr.appendChild(newCharityNameTd)
        newTr.appendChild(newCharityCurrencyAmountTd)
        newTr.appendChild(newCharityDonationDateTd)
        newTr.appendChild(newCharityCommentMessageTd)
        newTr.appendChild(newActionTd)
        tbody.appendChild(newTr)

        // localStorage.setItem("donations", tbody.innerHTML)
        // document.getElementById("bank_donation_tracker_forms").reset()
        
    }

const getTemporaryObject = () => {
    return temporaryObjectLog;
}

document.addEventListener("DOMContentLoaded", load);

if (typeof window !== "undefined") {
    module.exports = {
        
        getTemporaryObject,
        form_has_errors,
        validate,
        processDonation,

        // Test that the total donation amount updates when a record is delected.
        // Test that donation table updates correctly after data is added to localstorage
        load,

        // Test function for calculating the total donation amount.
        calculate,

        // Test that donation table updates correctly after data is added to localstorage
    

        // Test that deleting a record updates the localStorage and table correctly.
        // Test that the total donation amount updates when a record is delected.
        displayData
        
    

    };
}


},{}]},{},[1]);
