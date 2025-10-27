// JavaScript code for form validation

document.addEventListener("DOMContentLoaded", function() {
    // Retrieve the form and input field elements
    const form = document.getElementById("myForm");
    const input = document.getElementById("inputField");

    // Create a place to display messages
    let message = document.createElement("p");
    message.id = "feedback";
    message.style.marginTop = "8px";
    message.style.fontWeight = "bold";
    form.appendChild(message);

    // Add an event listener for form submission
    form.addEventListener("submit", function(event) {
        event.preventDefault(); // stop real submission

        // Define the regular expression pattern
        const pattern = /^[A-Za-z0-9]+$/;

        // Get the input value
        const inputValue = input.value.trim();

        // Test the input
        if (pattern.test(inputValue)) {
            // Valid input
            message.textContent = "Success! The input is valid.";
            message.style.color = "green";
            form.reset(); // clear field after success
        } else {
            // Invalid input message
            message.textContent = "Error: Please enter only letters and numbers (no spaces or symbols).";
            message.style.color = "red";
            input.focus();
        }
    });
});
