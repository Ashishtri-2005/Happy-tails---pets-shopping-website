document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        // Get form values
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value.trim();

        let errors = [];

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            errors.push("Enter a valid email address.");
        }

        // Validate phone number (10-digit format)
        const phonePattern = /^\d{10}$/;
        if (!phonePattern.test(phone)) {
            errors.push("Phone number must be 10 digits long.");
        }

        // Validate password (Minimum 6 characters)
        if (password.length < 6) {
            errors.push("Password must be at least 6 characters long.");
        }

        if (errors.length > 0) {
            alert(errors.join("\n"));
        } else {
            alert("Form submitted successfully!");
            form.submit(); // Uncomment to actually submit the form
        }
    });
});