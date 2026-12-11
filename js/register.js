
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registration-form");
    const successMessage = document.getElementById("form-success");
    const selectedTitle = document.getElementById("selected-activity-title");
    const selectedDetails = document.getElementById("selected-activity-details");

    if (!form) {
        console.error("Registration form not found. Check its ID.");
        return;
    }

    const parameters = new URLSearchParams(window.location.search);
    const activityId = parameters.get("id");
    const activity = typeof CATALOG !== "undefined"
        ? CATALOG.find(item => item.id === activityId)
        : null;

    if (activity) {
        selectedTitle.textContent = activity.title;
        selectedDetails.textContent =
            activity.category + " | " +
            activity.schedule + " | " +
            activity.venue;
    } else {
        selectedTitle.textContent = "No activity selected";
        selectedDetails.textContent = "Choose an activity from ";

        const exploreLink = document.createElement("a");
        exploreLink.href = "explore.html";
        exploreLink.textContent = "Explore Activities";
        selectedDetails.appendChild(exploreLink);
        selectedDetails.appendChild(document.createTextNode("."));
    }

    const fields = [
        {
            id: "full-name",
            errorId: "name-error",
            pattern: /^[\p{L}]+(?:\s+[\p{L}]+)*$/u,
            emptyMessage: "Please fill in your full name.",
            invalidMessage: "Wrong input. Example: James Kiongo."
        },
        {
            id: "institutional-email",
            errorId: "email-error",
            pattern: /^[A-Za-z0-9._%+-]+@alustudent\.com$/i,
            emptyMessage: "Please enter your institutional email.",
            invalidMessage: "Wrong input. Use an email such as james@alustudent.com."
        },
        {
            id: "student-id",
            errorId: "id-error",
            pattern: /^\d{10}$/,
            emptyMessage: "Please enter your Student ID.",
            invalidMessage: "Wrong input. Student ID must contain exactly 10 digits."
        },
        {
            id: "cohort",
            errorId: "cohort-error",
            pattern: /^(?:feb(?:ruary)?|oct(?:ober)?)\d{4}$/i,
            emptyMessage: "Please enter your cohort.",
            invalidMessage: "Wrong input. Use February or October followed by a four-digit year, e.g. Feb2026."
        }
    ];

    function validateField(field) {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.errorId);

        if (!input || !error) {
            console.error("Missing input or error element:", field.id);
            return false;
        }

        const value = input.value.trim();

        if (value === "") {
            error.textContent = field.emptyMessage;
            input.setAttribute("aria-invalid", "true");
            return false;
        }

        if (!field.pattern.test(value)) {
            error.textContent = field.invalidMessage;
            input.setAttribute("aria-invalid", "true");
            return false;
        }

        error.textContent = "";
        input.setAttribute("aria-invalid", "false");
        return true;
    }

    // Validate fields as the user types and when they leave a field.
    fields.forEach(function (field) {
        const input = document.getElementById(field.id);

        if (!input) {
            console.error("Input not found:", field.id);
            return;
        }

        input.addEventListener("input", function () {
            validateField(field);
        });

        input.addEventListener("blur", function () {
            validateField(field);
        });
    });

    // Stop registration unless EVERY field is valid.
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        // Hide any previous success message.
        if (successMessage) {
            successMessage.textContent = "";
            successMessage.classList.remove("show");
        }

        let allValid = true;
        let firstInvalidField = null;

        fields.forEach(function (field) {
            const isValid = validateField(field);

            if (!isValid) {
                allValid = false;

                if (!firstInvalidField) {
                    firstInvalidField = document.getElementById(field.id);
                }
            }
        });

        // Stop if at least one field is invalid.
        if (!allValid) {
            if (firstInvalidField) {
                firstInvalidField.focus();
            }
            return;
        }

        // Display successful registration confirmation.
        if (successMessage) {
            if (activity) {
                successMessage.textContent =
                    "Your interest in " + activity.title +
                    " has been validated locally. No details were sent or submitted.";
            } else {
                successMessage.textContent =
                    "Your registration details have been validated locally. " +
                    "No data was sent or submitted.";
            }
        }

        // Clear the form after successful validation.
        form.reset();

        fields.forEach(function (field) {
            const error = document.getElementById(field.errorId);
            const input = document.getElementById(field.id);

            if (error) error.textContent = "";
            if (input) input.setAttribute("aria-invalid", "false");
        });
    });
});
