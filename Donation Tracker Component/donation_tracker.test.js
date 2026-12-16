/**
 * Defines the test cases for the script.js module.
 *
 * @author COMP-2230 Faculty
 * @version 1.0.1
 */

// Imports method from the script we are testing
const { getTemporaryObject, form_has_errors, validate, processDonation,
    load, calculate, displayData, 
 } = require("./donation_tracker");

const fs = require("fs");
const path = require("path");

// Reads the HTML the script that's being tested works with
const html = fs.readFileSync(path.resolve(__dirname, "./donation_tracker.html"), "utf-8");

// Executes before each test in the module
beforeEach(() => {
    // Mount the HTML content to the virtual DOM
    document.documentElement.innerHTML = html.toString();
});


// Part 1 Testing

// Test 1: validate
describe("validate", () => {
test("return false when the form contains error", () => {

    // Arange
    document.getElementById("charity_name").value = "";
    document.getElementById("charity_currency_amount").value = "-100.00";
    document.getElementById("charity_donation_date").value = "12-04-2000";
    document.getElementById("charity_comment_message").value = "CHICKEN MAN";

    //Act
    const result = validate();

    // Assert
    expect(result).toEqual(false);

    })

    test("return true when the form contains correct information", () => {

    // Arange
    document.getElementById("charity_name").value = "Red Cross";
    document.getElementById("charity_currency_amount").value = "100.00";
    document.getElementById("charity_donation_date").value = "12-04-2000";
    document.getElementById("charity_comment_message").value = "CHICKEN MAN";

    //Act
    const result = validate();

    // Assert
    expect(result).toEqual(true);
    expect(getTemporaryObject()).toEqual({
        charityname: "Red Cross",
        amount: "100.00",
        date: "12-04-2000",
        comment: "CHICKEN MAN",
        })

    })
})
    // Test 2: form_has_errors

describe("form_has_errors", () => {
test("return true when the charity name is empty", () => {

    // Arange
    document.getElementById("charity_name").value = "";
    document.getElementById("charity_currency_amount").value = "100.00";
    document.getElementById("charity_donation_date").value = "12-04-2000";
    document.getElementById("charity_comment_message").value = "CHICKEN MAN";

    //Act
    const result = form_has_errors();

    // Assert
    expect(result).toEqual(true);
    expect(document.getElementById("charity_name_error").style.display).toEqual("block")

    })

    test("return true when the amount is a negative value", () => {

    // Arange
    document.getElementById("charity_name").value = "Red Cross";
    document.getElementById("charity_currency_amount").value = "-100.00";
    document.getElementById("charity_donation_date").value = "12-04-2000";
    document.getElementById("charity_comment_message").value = "CHICKEN MAN";

    //Act
    const result = form_has_errors();

    // Assert
    expect(result).toEqual(true);
    expect(document.getElementById("charity_amount_error").style.display).toEqual("block")

    })

        test("return true when the amount is not a number", () => {

    // Arange
    document.getElementById("charity_name").value = "Red Cross";
    document.getElementById("charity_currency_amount").value = "ABCDEFG";
    document.getElementById("charity_donation_date").value = "12-04-2000";
    document.getElementById("charity_comment_message").value = "CHICKEN MAN";

    //Act
    const result = form_has_errors();

    // Assert
    expect(result).toEqual(true);
    expect(document.getElementById("charity_amount_error").style.display).toEqual("block")

    })

            test("return true when the date is not in the correct format", () => {

    // Arange
    document.getElementById("charity_name").value = "Red Cross";
    document.getElementById("charity_currency_amount").value = "100.00";
    document.getElementById("charity_donation_date").value = "2000-03-02";
    document.getElementById("charity_comment_message").value = "CHICKEN MAN";

    //Act
    const result = form_has_errors();

    // Assert
    expect(result).toEqual(true);
    expect(document.getElementById("charity_date_error").style.display).toEqual("block")

    })

})

//Test 3: processDonation
describe("processDonation", () => {
test("return correct oject information", () => {
        // Act
        const result = processDonation(
            "Red Cross",
            "100.00",
            "12-04-2000",
            "CHICKEN MAN"
        )

        // Assert
        expect(result).toEqual({
            charityname: "Red Cross",
            amount: "100.00",
            date: "12-04-2000",
            comment: "CHICKEN MAN"
        });
    });

    test("should remove space in the charity name", () => {
        // Act
        const result = processDonation(
            " Red Cross ",
            "100.00",
            "12-04-2000",
            "CHICKEN MAN"
        )

        // Assert
        expect(result.charityname).toEqual("Red Cross")
    });

        test("should remove space in the amount", () => {
        // Act
        const result = processDonation(
            "Red Cross",
            " 100.00",
            "12-04-2000",
            "CHICKEN MAN"
        )

        // Assert
        expect(result.amount).toEqual("100.00")
    });
});

// Part 2 Testing 


// Test that donation table updates correctly after data is added to localstorage

// describe("Donation Table updates correctly after data is added to localStorage", () => {
// test("populates table rows from localStorage on load", () => {

//     // Arange
//     document.getElementById("charity_name").value = "";
//     document.getElementById("charity_currency_amount").value = "-100.00";
//     document.getElementById("charity_donation_date").value = "12-04-2000";
//     document.getElementById("charity_comment_message").value = "CHICKEN MAN";

//     //Act
//     const result = displayData();

//     // Assert
//     expect(result).toEqual(false);

//     })

// })


// load testing
const sampleDonations = [
    {
        charityname: "Chicken Man",
        amount: "300",
        date: "12-04-2000",
        comment: "Thank you"
    },
    {
        charityname: "Red Cross",
        amount: "500",
        date: "13-04-2000",
        comment: "Thank you"
    }
]

describe("load()", () => {
test("display donations saved in localStorage", () => {
    // Arrange
    localStorage.setItem("donations", JSON.stringify(sampleDonations))

    //Act
    load();

    // Assert
    let rows = document.querySelectorAll("#donation_line_input tr");

    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain("Chicken Man");
    expect(rows[1].textContent).toContain("Red Cross");

    })

    test("display an empty table when there are no doations", () => {
    // Arrange
    localStorage.setItem("donations", JSON.stringify([]))

    //Act
    load();

    // Assert
    let rows = document.querySelectorAll("#donation_line_input tr");

    expect(rows.length).toBe(0);
    })  
})

// 
describe("displayData())", () => {
test("display the charity name", () => {
    // Arrange
    let donation = sampleDonations[0]

    //Act
    displayData(donation);

    // Assert
    let rows = document.querySelectorAll("#donation_line_input tr");

    expect(rows[0].textContent).toContain("Chicken Man");

    })

test("display the charity amount and date", () => {
    // Arrange
    let donation = sampleDonations[0]

    //Act
    displayData(donation);

    // Assert
    let rows = document.querySelectorAll("#donation_line_input tr");

    expect(rows[0].textContent).toContain("300");
    expect(rows[0].textContent).toContain("12-04-2000");

    })

test("display the charity comment and delete button", () => {
    // Arrange
    let donation = sampleDonations[0]

    //Act
    displayData(donation);

    // Assert
    let rows = document.querySelectorAll("#donation_line_input tr");

    expect(rows[0].textContent).toContain("Thank you");
    expect(rows[0].querySelector("button").textContent).toBe("Delete");

    })

})

// Calculate the donation amount total

describe("calculate())", () => {
test("display the total amount in table of donations", () => {
    // Arrange
    localStorage.setItem("donations", JSON.stringify(sampleDonations));
    load();
    //Act
    let total = calculate()

    // Assert
    expect(total).toEqual("$800.00");
    })

test("display the total amount in table of donations", () => {
    // Arrange
    localStorage.setItem("donations", JSON.stringify([]));
    load();
    //Act
    let total = calculate()

    // Assert
    expect(total).toEqual("$0.00");
    })

// Deleting a record updates the localStorage and table correctly.

describe("Delete donation", () => {
test("delete a donation from localStorage", () => {
    // Arrange
    localStorage.setItem("donations", JSON.stringify(sampleDonations));
    load();
    window.confirm = () => true;

    //Act
    document.querySelector("#donation_line_input button").click();

    // Assert
    let savedDonation = JSON.parse(localStorage.getItem("donations"))

    expect(savedDonation.length).toBe(1)
    })

test("does not delete a donation from localStorage when the user cancels.", () => {
    // Arrange
    localStorage.setItem("donations", JSON.stringify(sampleDonations));
    load();
    window.confirm = () => false;

    //Act
    document.querySelector("#donation_line_input button").click();

    // Assert
    let savedDonation = JSON.parse(localStorage.getItem("donations"))

    expect(savedDonation.length).toBe(2)
    })

test("update total when one donation is confirmed deleted.", () => {
    localStorage.setItem("donations", JSON.stringify(sampleDonations));
    load();
    window.confirm = () => true;

    //Act
    document.querySelector("#donation_line_input button").click();

    // Assert
    let total = document.getElementById("charity_total_amount_donated").textContent

    expect(total).toBe("$300.00")
    })

test("update total when one donation is confirmed deleted.", () => {
    localStorage.setItem("donations", JSON.stringify(sampleDonations));
    load();
    window.confirm = () => true;

    //Act
    let button = document.querySelectorAll("#donation_line_input button");

    button[0].click()

    document.querySelector("#donation_line_input button").click();
    // Assert
    let total = document.getElementById("charity_total_amount_donated").textContent

    expect(total).toBe("$0.00")
    })
})




























})

