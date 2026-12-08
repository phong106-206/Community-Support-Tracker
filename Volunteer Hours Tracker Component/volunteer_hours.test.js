// Imports methods from the script we are testing
const { formHasErrors, processVolunteer } = require("./volunteer_hours");

const fs = require("fs");
const path = require("path");

// Reads the HTML file that the script works with
const html = fs.readFileSync(
    path.resolve(__dirname, "./volunteer_hours.html"), "utf-8");

// Executes before each test
beforeEach(() => {
    // Mount the HTML content to the virtual DOM
    document.documentElement.innerHTML = html.toString();

});

// Test 1: formHasErrors()
describe("formHasErrors", () => {
    test("identifies an empty charity name", () => {
        document.getElementById("volunteer-charity").value = "";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies empty volunteer hours", () => {
        document.getElementById("volunteer-hours").value = "";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies an empty volunteer date", () => {
        document.getElementById("volunteer-date").value = "";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies an empty experience rating", () => {
        document.getElementById("experience-rating").value = "";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies a charity name containing only spaces", () => {
        document.getElementById("volunteer-charity").value = "   ";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies non-numeric volunteer hours", () => {

        let hoursInput = document.getElementById("volunteer-hours");
        hoursInput.type = "text";
        hoursInput.value = "abc";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies negative volunteer hours", () => {
        document.getElementById("volunteer-hours").value = "-5";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies zero volunteer hours", () => {
        document.getElementById("volunteer-hours").value = "0";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies an experience rating below 1", () => {
        document.getElementById("experience-rating").value = "0";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies an experience rating above 5", () => {
        document.getElementById("experience-rating").value = "6";
        expect(formHasErrors()).toBe(true);
    });

    test("identifies a decimal experience rating", () => {
        document.getElementById("experience-rating").value = "3.5";
        expect(formHasErrors()).toBe(true);
    });

    test("returns false when all fields contain valid values", () => {
        document.getElementById("volunteer-charity").value = "Red Cross";
        document.getElementById("volunteer-hours").value = "5";
        document.getElementById("volunteer-date").value = "2026-12-03";
        document.getElementById("experience-rating").value = "5";
        expect(formHasErrors()).toBe(false);
    });

});

// Test 2: processVolunteer()
describe("processVolunteer", () => {

    test("returns the correct volunteer data object", () => {
        // Arrange
        jest.spyOn(Date, "now").mockReturnValue(123456);

        // Act
        let result = processVolunteer(
            "Red Cross",
            "5",
            "2026-12-03",
            "5"
        );

        // Assert
        expect(result).toEqual({
            id: 123456,
            charityName: "Red Cross",
            hours: 5,
            date: "2026-12-03",
            rating: 5
        });

    });

    test("removes extra spaces from charity name", () => {

        let result = processVolunteer(
            "  Red Cross  ",
            "5",
            "2026-12-03",
            "4"
        );

        expect(result.charityName).toBe("Red Cross");

    });

    test("converts volunteer hours and rating into numbers", () => {

        let result = processVolunteer(
            "Red Cross",
            "3",
            "2026-12-03",
            "4"
        );

        expect(result.hours).toBe(3);
        expect(result.rating).toBe(4);

    });

});