/**
 * Defines the test cases for the event_signup.js module.
 *
 * @author Jeremy Fuentes Rivera Ramirez
 * @version 1.0.0
 */

// Imports method from the script I am testing
const {
    formHasErrors, validateEmail, validateRole, getSignupData,
    validate, resetForm, init,
    showError, hideAllErrors, formFieldHasInput, saveSignupData,
    renderSummary, saveSignups, renderTable, deleteSignup
} = require("./event_signup");

const fs = require("fs");
const path = require("path");

// Reads the HTML the script that's being tested works with
const html = fs.readFileSync(path.resolve(__dirname, "event_signup.html"), "utf-8");

// Executes before each test in the module
beforeEach(() => {
    // Mount the HTML content to the virtual DOM
    document.documentElement.innerHTML = html.toString();
});

// Executes after each test in the module
afterEach(() => {
    // Removes the logs of the spies to start each testy clean
    jest.restoreAllMocks();
});


// STAGE 1: Testing this methods only 

/**
 * formHasErrors()
 * --- 1. all the fields valid
 * --- 2. event name empty
 * --- 3. representative name empty
 * --- 4. email empty
 * --- 5. role not selected
 * --- 6. event name field with only spaces
 */
describe("formHasErrors", () => {
    test("returns false when all the fields are valid", () => {
        // Arrange
        document.getElementById("ename").value = "Food Drive";
        document.getElementById("rname").value = "Jeremy Fuentes";
        document.getElementById("email").value = "jeremy@rrc.ca";
        document.getElementById("roles").value = "sponsor";

        // Act, Assert
        expect(formHasErrors()).toBe(false);
    });

    test("returns true when the event name is empty", () => {
        // Arrange
        document.getElementById("ename").value = "";
        document.getElementById("rname").value = "Jeremy Fuentes";
        document.getElementById("email").value = "jeremy@rrc.ca";
        document.getElementById("roles").value = "sponsor";

        // Act
        const result = formHasErrors();

        // Assert
        expect(result).toBe(true);
    });

    test("returns true when the representative name is empty", () => {
        // Arrange
        document.getElementById("ename").value = "Food Drive";
        document.getElementById("rname").value = "";
        document.getElementById("email").value = "jeremy@rrc.ca";
        document.getElementById("roles").value = "sponsor";

        // Act
        const result = formHasErrors();

        // Assert
        expect(result).toBe(true);
    });

    test("returns true when the email is empty", () => {
        // Arrange
        document.getElementById("ename").value = "Food Drive";
        document.getElementById("rname").value = "Jeremy Fuentes";
        document.getElementById("email").value = "";
        document.getElementById("roles").value = "sponsor";

        // Act
        const result = formHasErrors();

        // Assert
        expect(result).toBe(true);
    });

    test("returns true when the role is not selected", () => {
        // Arrange
        document.getElementById("ename").value = "Food Drive";
        document.getElementById("rname").value = "Jeremy Fuentes";
        document.getElementById("email").value = "jeremy@rrc.ca";
        document.getElementById("roles").value = "";

        // Act
        const result = formHasErrors();

        // Assert
        expect(result).toBe(true);
    });

    test("returns true when event name text field only has spaces", () => {
        // Arrange
        document.getElementById("ename").value = "     ";
        document.getElementById("rname").value = "Jeremy Fuentes";
        document.getElementById("email").value = "jeremy@rrc.ca";
        document.getElementById("roles").value = "sponsor";

        // Act
        const result = formHasErrors();

        // Assert
        expect(result).toBe(true);
    });
});

/**
 * validateEmail(errorFlag)
 * --- 1. valid email
 * --- 2. email without "@"
 * --- 3. email without "."
 * --- 4. email without text before "@"
 */
describe("validateEmail", () => {
    test("returns false when the email is valid", () => {
        // Arrange
        document.getElementById("email").value = "jeremy@rrc.ca";

        // Act, Assert
        expect(validateEmail(false)).toBe(false);
    });

    test("returns true and shows the error when the email has no @", () => {
        // Arrange
        document.getElementById("email").value = "jeremyrrc.ca";

        // Act
        const result = validateEmail(false);

        // Assert
        expect(result).toBe(true);
        expect(document.getElementById("email-error").style.display).toBe("block");
    });

    test("returns true and shows the error when the email has no .", () => {
        // Arrange
        document.getElementById("email").value = "jeremy@rrc";

        // Act
        const result = validateEmail(false);

        // Assert
        expect(result).toBe(true);
        expect(document.getElementById("email-error").style.display).toBe("block");
    });

    test("returns true and shows the error when the email has no text before the @", () => {
        // Arrange
        document.getElementById("email").value = "@rrc.ca";

        // Act
        const result = validateEmail(false);

        // Assert
        expect(result).toBe(true);
        expect(document.getElementById("email-error").style.display).toBe("block");
    });
});

/**
 * validateRole(errorFlag)
 * --- 1. role chosen
 * --- 2. role not chosen
 * --- 3. role chosen, an error was already found
 */
describe("validateRole", () => {
    test("returns false when a role is chosen", () => {
        // Arrange
        const errorFlag = false;
        document.getElementById("roles").value = "sponsor";

        // Act
        const result = validateRole(errorFlag);

        // Assert
        expect(result).toBe(false);
    });

    test("returns true and shows the error when no role is chosen", () => {
        // Arrange
        const errorFlag = false;
        document.getElementById("roles").value = "";

        // Act
        const result = validateRole(errorFlag);

        // Assert
        expect(result).toBe(true);
        expect(document.getElementById("roles-error").style.display).toBe("block");
    });

    test("keeps the previous error when a role is chosen", () => {
        // Arrange
        const errorFlag = true;
        document.getElementById("roles").value = "sponsor";

        // Act
        const result = validateRole(errorFlag);

        // Assert
        expect(result).toBe(true);
    });
});

/**
 * getSignupData(eventName, representativeName, email, role)
 * --- 1. valid inputs
 * --- 2. text values with extra spaces
 */
describe("getSignupData", () => {
    test("returns the data object when the inputs are valid", () => {
        // Act
        const result = getSignupData("Food Drive", "Jeremy Fuentes", "jeremy@rrc.ca", "sponsor");

        // Assert
        expect(result).toEqual({
            eventName: "Food Drive",
            representativeName: "Jeremy Fuentes",
            email: "jeremy@rrc.ca",
            role: "sponsor"
        });
    });

    test("removes the extra spaces of the text values", () => {
        // Act
        const result = getSignupData("  Food Drive ", " Jeremy Fuentes  ", "  jeremy@rrc.ca ", "sponsor");

        // Assert
        expect(result).toEqual({
            eventName: "Food Drive",
            representativeName: "Jeremy Fuentes",
            email: "jeremy@rrc.ca",
            role: "sponsor"
        });
    });
});

/**
 * submit the form with valid data
 * --- 1. no error messages displayed
 */
describe("submit the form with valid data", () => {
    // Previous message for testing: 1. temporary data object updated

    // This test is no longer valid since I am not printing to the console anymore.
    // test("temporary data object updated with the form values", () => {
    //     // Note that "spyOn" was used to know the output console, and mockImplementation is meant
    //     // to avoid cluttered information on the terminal.
    //     // Arrange
    //     const consoleOutput = jest.spyOn(console, "log").mockImplementation(() => {});
    //     const event = new Event("submit");
    //     document.getElementById("ename").value = "Food Drive";
    //     document.getElementById("rname").value = "Jeremy Fuentes";
    //     document.getElementById("email").value = "jeremy@rrc.ca";
    //     document.getElementById("roles").value = "sponsor";

    //     // Act
    //     validate(event);

    //     // Assert
    //     expect(consoleOutput).toHaveBeenCalledWith({
    //         eventName: "Food Drive",
    //         representativeName: "Jeremy Fuentes",
    //         email: "jeremy@rrc.ca",
    //         role: "sponsor"
    //     });
    // });

    test("no error messages displayed", () => {
        // Arrange
        // Consuming the terminal output but not saving it.
        jest.spyOn(console, "log").mockImplementation(() => {});
        const event = new Event("submit");
        document.getElementById("ename").value = "Food Drive";
        document.getElementById("rname").value = "Jeremy Fuentes";
        document.getElementById("email").value = "jeremy@rrc.ca";
        document.getElementById("roles").value = "sponsor";

        // Act
        validate(event);

        // Assert
        expect(document.getElementById("ename-error").style.display).toBe("none");
        expect(document.getElementById("rname-error").style.display).toBe("none");
        expect(document.getElementById("email-error").style.display).toBe("none");
        expect(document.getElementById("roles-error").style.display).toBe("none");
    });
});

/**
 * submit the form with invalid or incomplete data
 * --- 1. empty form, all the error messages displayed
 * --- 2. one field missing, only its error message displayed
 * --- 3. invalid email, email error message shown
 * --- 4. temporary data object not updated
 */
describe("submit the form with invalid or incomplete data", () => {
    test("all the error messages displayed when the form is empty", () => {
        // Arrange
        const event = new Event("submit");

        // Act
        validate(event);

        // Assert
        expect(document.getElementById("ename-error").style.display).toBe("block");
        expect(document.getElementById("rname-error").style.display).toBe("block");
        expect(document.getElementById("email-error").style.display).toBe("block");
        expect(document.getElementById("roles-error").style.display).toBe("block");
    });

    test("only the error message of the missing field displayed", () => {
        // Arrange
        const event = new Event("submit");
        document.getElementById("ename").value = "Food Drive";
        document.getElementById("rname").value = "";
        document.getElementById("email").value = "jeremy@rrc.ca";
        document.getElementById("roles").value = "sponsor";

        // Act
        validate(event);

        // Assert
        expect(document.getElementById("rname-error").style.display).toBe("block");
        expect(document.getElementById("ename-error").style.display).toBe("none");
        expect(document.getElementById("email-error").style.display).toBe("none");
        expect(document.getElementById("roles-error").style.display).toBe("none");
    });

    test("email error message displayed when the email is invalid", () => {
        // Arrange
        const event = new Event("submit");
        document.getElementById("ename").value = "Food Drive";
        document.getElementById("rname").value = "Jeremy Fuentes";
        document.getElementById("email").value = "jeremy@";
        document.getElementById("roles").value = "sponsor";

        // Act
        validate(event);

        // Assert
        expect(document.getElementById("email-error").style.display).toBe("block");
    });

    test("temporary data object not updated", () => {
        // Arrange
        const consoleOutput = jest.spyOn(console, "log").mockImplementation(() => {});
        const event = new Event("submit");
        document.getElementById("ename").value = "Food Drive";

        // Act
        validate(event);

        // Assert
        expect(consoleOutput).not.toHaveBeenCalled();
    });
});

/**
 * showError(id, errorFlag)
 * --- 1. error message of the field displayed
 * --- 2. field focused when it is the first error
 * --- 3. field not focused when an error was already found
 * --- 4. returns true
 */
describe("showError", () => {
    test("displays the error message of the field", () => {
        // Arrange
        document.getElementById("ename-error").style.display = "none";

        // Act
        showError("ename", false);

        // Assert
        expect(document.getElementById("ename-error").style.display).toBe("block");
    });

    test("focuses the field when it is the first error", () => {
        // Act
        showError("rname", false);

        // Assert
        expect(document.activeElement).toBe(document.getElementById("rname"));
    });

    test("does not focus the field when an error was already found", () => {
        // Arrange
        document.getElementById("ename").focus();

        // Act
        showError("rname", true);

        // Assert
        expect(document.activeElement).toBe(document.getElementById("ename"));
    });

    test("returns true", () => {
        // Act, Assert
        expect(showError("ename", false)).toBe(true);
    });
});

/**
 * hideAllErrors()
 * --- 1. all the error messages hidden
 */
describe("hideAllErrors", () => {
    test("hides all the error messages", () => {
        // Arrange
        document.getElementById("ename-error").style.display = "block";
        document.getElementById("rname-error").style.display = "block";
        document.getElementById("email-error").style.display = "block";
        document.getElementById("roles-error").style.display = "block";

        // Act
        hideAllErrors();

        // Assert
        expect(document.getElementById("ename-error").style.display).toBe("none");
        expect(document.getElementById("rname-error").style.display).toBe("none");
        expect(document.getElementById("email-error").style.display).toBe("none");
        expect(document.getElementById("roles-error").style.display).toBe("none");
    });
});

/**
 * formFieldHasInput(fieldElement)
 * --- 1. field with text
 * --- 2. empty field
 * --- 3. field with only spaces
 */
describe("formFieldHasInput", () => {
    test("returns true when the field has text", () => {
        // Arrange
        document.getElementById("ename").value = "Food Drive";

        // Act, Assert
        expect(formFieldHasInput(document.getElementById("ename"))).toBe(true);
    });

    test("returns false when the field is empty", () => {
        // Arrange
        document.getElementById("ename").value = "";

        // Act, Assert
        expect(formFieldHasInput(document.getElementById("ename"))).toBe(false);
    });

    test("returns false when the field only has spaces", () => {
        // Arrange
        document.getElementById("ename").value = "     ";

        // Act, Assert
        expect(formFieldHasInput(document.getElementById("ename"))).toBe(false);
    });
});

// I commented this section since I no longer output anything to the console.
// /**
//  * saveSignupData()
//  * --- 1. form values saved and printed
//  */
// describe("saveSignupData", () => {
//     test("saves the form values and prints them", () => {
//         // Arrange
//         const consoleOutput = jest.spyOn(console, "log").mockImplementation(() => {});
//         document.getElementById("ename").value = "  Food Drive ";
//         document.getElementById("rname").value = "Jeremy Fuentes";
//         document.getElementById("email").value = "jeremy@rrc.ca";
//         document.getElementById("roles").value = "sponsor";

//         // Act
//         saveSignupData();

//         // Assert
//         expect(consoleOutput).toHaveBeenCalledWith({
//             eventName: "Food Drive",
//             representativeName: "Jeremy Fuentes",
//             email: "jeremy@rrc.ca",
//             role: "sponsor"
//         });
//     });
// });

/**
 * resetForm()
 * --- 1. error messages hidden and event name field focused
 */
describe("resetForm", () => {
    test("hides the error messages and focuses the event name field", () => {
        // Arrange
        document.getElementById("email-error").style.display = "block";
        document.getElementById("email").focus();

        // Act
        resetForm();

        // Assert
        expect(document.getElementById("email-error").style.display).toBe("none");
        expect(document.activeElement).toBe(document.getElementById("ename"));
    });
});

/**
 * init()
 * --- 1. error messages hidden
 * --- 2. submit event connected to validate
 * --- 3. reset event connected to resetForm
 */
describe("init", () => {
    test("hides the error messages", () => {
        // Arrange
        document.getElementById("ename-error").style.display = "block";

        // Act
        init();

        // Assert
        expect(document.getElementById("ename-error").style.display).toBe("none");
    });

    test("connects the submit event to validate", () => {
        // Arrange
        init();

        // Act
        document.querySelector('button[type="submit"]').click();

        // Assert
        expect(document.getElementById("ename-error").style.display).toBe("block");
    });

    test("connects the reset event to resetForm", () => {
        // Arrange
        init();
        document.getElementById("email-error").style.display = "block";

        // Act
        document.querySelector('button[type="reset"]').click();

        // Assert
        expect(document.getElementById("email-error").style.display).toBe("none");
    });
});


// STAGE 2: Testing new methods

// This was declared here to be used across the testing, so that I don't declare it many times.
const signups = [
	{eventName: "Food Drive", representativeName: "Ana Lopez", email: "ana@rrc.ca", role: "sponsor"},
	{eventName: "Cleanup", representativeName: "Luis Perez", email: "luis@rrc.ca", role: "organizer"}
];
/*
 * -- 1. summary generated by role
 * -- 2. deleting a record updates localStorage and the table
 * -- 3. summary updated when a record is deleted
 */
describe("summary and deletion", () => {

    // Clearing the localStorage so that data saved by earlier tests doesn't affect these
	beforeEach(() => {
		localStorage.clear();
	});

	test("generates the upcoming events summary by role", () => {

		// Act
        window.confirm = () => true;
		renderSummary(signups);

		// Assert
		const lines = document.querySelectorAll("#role-summary li");
		expect(lines.length).toBe(4);
		expect(lines[0].textContent).toBe("sponsor (1): Food Drive");
		expect(lines[1].textContent).toBe("participant (0)");
		expect(lines[2].textContent).toBe("organizer (1): Cleanup");
		expect(lines[3].textContent).toBe("volunteer (0)");
	});

	test("deleting a record updates localStorage and the table", () => {
		// Arrange
		saveSignups(signups);
		renderTable(signups);

		// Act
		deleteSignup(0);

		// Assert
		expect(JSON.parse(localStorage.getItem("signups"))).toEqual([signups[1]]);

		const rows = document.querySelectorAll("#signup-list tr");
		expect(rows.length).toBe(1);
		expect(rows[0].textContent).toContain("Cleanup");
	});

	test("updates the summary when a record is deleted", () => {
		// Arrange
		saveSignups(signups);
		renderTable(signups);

		// Act
		deleteSignup(0);

		// Assert
		const lines = document.querySelectorAll("#role-summary li");
		expect(lines[0].textContent).toBe("sponsor (0)");
		expect(lines[2].textContent).toBe("organizer (1): Cleanup");
	});
});

/*
 * -- 1. saved data displayed in the table when the page loads
 * -- 2. a registered signup is saved and displayed
 */
describe("saved data is displayed", () => {
    // This was declared here to be used across the testing, so that I don't declare it many times.
	const signup = {eventName: "Gala", representativeName: "Maria Diaz", email: "maria@rrc.ca", role: "volunteer"};

	beforeEach(() => {
		localStorage.clear();
	});

	test("displays the data saved in localStorage when the page loads", () => {
		// Arrange
		localStorage.setItem("signups", JSON.stringify([signup]));

		// Act
		init();

		// Assert
		expect(document.querySelector("#signup-list tr").textContent).toContain("Gala");
	});

	test("saves and displays a signup registered with the form", () => {
		// Arrange
		init();
		document.getElementById("ename").value = signup.eventName;
		document.getElementById("rname").value = signup.representativeName;
		document.getElementById("email").value = signup.email;
		document.getElementById("roles").value = signup.role;

		// Act
		document.querySelector('button[type="submit"]').click();

		// Assert
		expect(JSON.parse(localStorage.getItem("signups"))).toEqual([signup]);
		expect(document.querySelector("#signup-list tr").textContent).toContain("Gala");
	});
});

/*
 * -- 1. The button "delete" eliminates information from the local storage, table and signups summary
 * -- 2. The record is kept when the deletion is performed.
 */
describe("delete button", () => {
    // This was declared here to be used across the testing, so that I don't declare it many times.
    beforeEach(() => {
        localStorage.clear();
    });

    test("removes the signup when the button is clicked", () => {
        // Arrange
        const signup = {eventName: "Gala", representativeName: "Maria Diaz", email: "maria@rrc.ca", role: "volunteer"};
        localStorage.setItem("signups", JSON.stringify([signup]));
        init();

        // Act
        document.querySelector("#signup-list button").click();

        // Assert
        expect(JSON.parse(localStorage.getItem("signups"))).toEqual([]);
        expect(document.querySelectorAll("#signup-list tr").length).toBe(0);
    });

    test("keeps the record when the deletion is cancelled", () => {
        // Arrange
        window.confirm = () => false;
        saveSignups(signups);
        renderTable(signups);

        // Act
        deleteSignup(0);

        // Assert
        expect(JSON.parse(localStorage.getItem("signups"))).toEqual(signups);
        expect(document.querySelectorAll("#signup-list tr").length).toBe(2);
    });
});

