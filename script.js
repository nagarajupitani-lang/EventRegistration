
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const college = document.getElementById("college").value.trim();
    const eventName = document.getElementById("event").value;

    const mobilePattern = /^[0-9]{10}$/;

    if (!mobilePattern.test(mobile)) {
        message.style.color = "red";
        message.textContent = "Please enter a valid 10-digit mobile number.";
        return;
    }

    message.style.color = "green";
    message.textContent =
        "Registration successful! Welcome, " + name + ".";

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Mobile:", mobile);
    console.log("College:", college);
    console.log("Event:", eventName);

});
