/**
 * Defines the test cases for the event_signup.js module.
 *
 * @author COMP-2230 Faculty
 * @version 1.0.1
 */

// Imports method from the script we are testing
const { validate, formHasErrors, showError, hideAllErrors, resetForm, getSignupData, formFieldHasInput, init } = require("./event_signup");

const fs = require("fs");
const path = require("path");

// Reads the HTML the script that's being tested works with
const html = fs.readFileSync(path.resolve(__dirname, "event_signup.html"), "utf-8");

// Executes before each test in the module
beforeEach(() => {
    // Mount the HTML content to the virtual DOM
    document.documentElement.innerHTML = html.toString();
});

/**
 * addNumbers(number, number)
 * --- 1. both arguments positive numbers
 * --- 2, 3. one argument positive, one argument negative
 * --- 4. both arguments negative numbers
 * --- 5. first argument not a number type
 * --- 6. second argument not a number type
 */
describe("validate", () => {
    test("returns sum when both arguments are positive numbers", () => {
        expect(addNumbers(10, 20)).toBe(30);
    });

    test("returns sum when first argument positive, second argument negative", () => {
        expect(addNumbers(10, -20)).toBe(-10);
    });

    test("returns sum when first argument negative, second argument positive", () => {
        expect(addNumbers(-10, 20)).toBe(10);
    });

    test("returns sum when both arguments negative", () => {
        expect(addNumbers(-10, -20)).toBe(-30);
    });

    test("TypeError when first argument not a number", () => {
        // Tests for the expected error type
        expect(() => addNumbers("10", 20)).toThrow(TypeError)

        // Tests for the expected error message
        expect(() => addNumbers("10", 20)).toThrow("firstNumber must be a number");
    });

    test("TypeError when second argument not a number", () => {
        expect(() => addNumbers(10, "20")).toThrow(TypeError);
        expect(() => addNumbers(10, "20")).toThrow("secondNumber must be a number");
    });
});

/**
 * updateDom()
 * --- 1. result element exists
 * --- 2. result element does not exist
 */
describe("updateDOM", () => {
    test("when the result element exists, DOM updated", () => {
        // Act
        updateDOM(30);

        // Assert
        expect(document.getElementById("result").innerText)
            .toBe("The result of the operation is 30");
    });

    test("when the result element does not exist, undefined", () => {
        // Arrange
        let result = document.querySelector("#result");
        result.parentNode.removeChild(result);

        // Act, Assert
        expect(updateDOM(30)).toBeUndefined();
    });
});

/**
 * init()
 * --- 1. result element initialized
 */
describe("init", () => {
    test("result element initialized", () => {
        // Act
        init();

        // Assert
        expect(document.getElementById("result").innerText)
            .toBe("The result of the operation is 30");
    });
});