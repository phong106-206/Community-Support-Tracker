// Imports methods from the script we are testing
const { 
    formHasErrors, 
    processVolunteer, 
    loadVolunteerLogs,
    calculateVolunteerTotal,
    displayVolunteerLogs,
    deleteVolunteerLog
} = require("./volunteer_hours");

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

// Sample volunteer records for testing
const sampleVolunteerLogs = [
    {
        id: 12345,
        charityName: "Red Cross",
        hours: 5,
        date: "2026-12-01",
        rating: 5
    },
    {
        id: 67890,
        charityName: "Food Bank",
        hours: 3,
        date: "2026-12-02",
        rating: 4
    },
    {
        id: 24680,
        charityName: "Animal Shelter",
        hours: 4,
        date: "2026-12-03",
        rating: 5
    }
]

// Test 3: loadVolunteerLogs()
describe("loadVolunteerLogs", () => {
    test("loads volunteer records from localStorage", () => {

        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));

        // Act
        loadVolunteerLogs();

        // Assert
        expect(calculateVolunteerTotal()).toBe(12);

    });

    test("returns an empty array when localStorage has no volunteer records", () => {

        // Arrange
        localStorage.removeItem("volunteerLogs");

        // Act
        loadVolunteerLogs();

        // Assert
        expect(calculateVolunteerTotal()).toBe(0);

    });

});

// Test 4: calculateVolunteerTotal()
describe("calculateVolunteerTotal", () => {
    test("calculates the correct total volunteer hours", () => {

        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));

        // Act
        loadVolunteerLogs();

        let result = calculateVolunteerTotal();

        // Assert
        expect(result).toBe(12);

    });

    test("returns zero when there are no volunteer records", () => {

        // Arrange
        localStorage.removeItem("volunteerLogs");

        // Act
        loadVolunteerLogs();

        let result = calculateVolunteerTotal();

        // Assert
        expect(result).toBe(0);

    });

});

// Test 5: displayVolunteerLogs()
describe("displayVolunteerLogs", () => {
    test("displays all volunteer records in the table", () => {

        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));

        // Act
        loadVolunteerLogs();
        displayVolunteerLogs();

        // Assert
        let rows = document.querySelectorAll("#volunteer-table-body tr");

        expect(rows.length).toBe(3);

    });

    test("displays the correct charity names in the table", () => {

        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));

        // Act
        loadVolunteerLogs();
        displayVolunteerLogs();

        // Assert
        let tableBody = document.getElementById("volunteer-table-body");

        expect(tableBody.textContent).toContain("Red Cross");
        expect(tableBody.textContent).toContain("Food Bank");
        expect(tableBody.textContent).toContain("Animal Shelter");

    });

    test("displays the correct total volunteer hours", () => {

        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));

        // Act
        loadVolunteerLogs();
        displayVolunteerLogs();

        // Assert
        expect( document.getElementById("volunteer-total").textContent).toBe("12");

    });

    test("displays the empty message when there are no volunteer records", () => {

        // Arrange
        localStorage.removeItem("volunteerLogs");

        // Act
        loadVolunteerLogs();
        displayVolunteerLogs();

        // Assert
        expect(document.getElementById("volunteer-empty").style.display).toBe("block");

    });

    test("hides the empty message when volunteer records exist", () => {

        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));

        // Act
        loadVolunteerLogs();
        displayVolunteerLogs();

        // Assert
        expect(document.getElementById("volunteer-empty").style.display ).toBe("none");

    });

    test("displays a delete button for each volunteer record", () => {

        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));

        // Act
        loadVolunteerLogs();
        displayVolunteerLogs();

        // Assert
        let deleteButtons = document.querySelectorAll(".delete-button");

        expect(deleteButtons.length).toBe(3);

    });

});

// Test 6: deleteVolunteerLog()
describe("deleteVolunteerLog", () => {
    test("deletes the selected volunteer record from localStorage", () => {

        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));
        loadVolunteerLogs();
        displayVolunteerLogs();

        window.confirm = () => true;

        // Act
        deleteVolunteerLog(67890);

        // Assert
        let savedLogs = JSON.parse(localStorage.getItem("volunteerLogs"));

        expect(savedLogs.length).toBe(2);
        expect(savedLogs.some(log => log.id === 67890)).toBe(false);

    });

    test("keeps the other volunteer records after deleting one record", () => {
        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));
        loadVolunteerLogs();
        displayVolunteerLogs();

        window.confirm = () => true;

        // Act
        deleteVolunteerLog(67890);

        // Assert
        let savedLogs = JSON.parse(localStorage.getItem("volunteerLogs"));

        expect(savedLogs.some(log => log.id === 12345)).toBe(true);
        expect(savedLogs.some(log => log.id === 24680)).toBe(true);

    });

    test("removes the selected volunteer record from the table", () => {
        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));
        loadVolunteerLogs();
        displayVolunteerLogs();

        window.confirm = () => true;

        // Act
        deleteVolunteerLog(67890);

        // Assert
        let tableBody = document.getElementById("volunteer-table-body");

        expect(tableBody.textContent).not.toContain("Food Bank");
        expect(tableBody.querySelectorAll("tr").length).toBe(2);

    });

    test("updates the total volunteer hours after deleting a record", () => {
        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));
        loadVolunteerLogs();
        displayVolunteerLogs();

        window.confirm = () => true;

        // Act
        deleteVolunteerLog(67890);

        // Assert
        expect(document.getElementById("volunteer-total").textContent).toBe("9");

    });

    test("displays the empty message after deleting all volunteer records", () => {
        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));
        loadVolunteerLogs();
        displayVolunteerLogs();

        window.confirm = () => true;

        // Act
        deleteVolunteerLog(12345);
        deleteVolunteerLog(67890);
        deleteVolunteerLog(24680);

        // Assert
        expect(document.getElementById("volunteer-empty").style.display).toBe("block");
        expect(document.querySelectorAll("#volunteer-table-body tr").length).toBe(0);

    });

    test("deletes a volunteer record when its delete button is clicked", () => {
        // Arrange
        localStorage.setItem("volunteerLogs", JSON.stringify(sampleVolunteerLogs));
        loadVolunteerLogs();
        displayVolunteerLogs();

        window.confirm = () => true;

        let deleteButtons = document.querySelectorAll(".delete-button");

        // Act
        deleteButtons[1].click();

        // Assert
        let savedLogs = JSON.parse(localStorage.getItem("volunteerLogs"));

        expect(savedLogs.length).toBe(2);
        expect(savedLogs.some(log => log.id === 67890)).toBe(false);

    });

});