
// DOM Selectors
const loginForm = document.getElementById("loginForm");

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const message = document.getElementById("message");

// Property way: onclick event
const loginButton = loginForm.querySelector("button");

loginButton.onclick = function () {
    console.log("Login button clicked");
};

// Property way: onchange event
usernameInput.onchange = function () {
    console.log("Username changed");
};

// Event listener: keyboard event
passwordInput.addEventListener("keyup", function (event) {

    if (event.key === "Enter") {
        console.log("Enter pressed in password field");
    }

});

// Event listener: mouse event
loginButton.addEventListener("mouseenter", function () {
    loginButton.style.opacity = "0.8";
});

loginButton.addEventListener("mouseleave", function () {
    loginButton.style.opacity = "1";
});

// Form submission
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const enteredUsername = usernameInput.value.trim();
    const enteredPassword = passwordInput.value;

    // Validate fields
    if (!enteredUsername || !enteredPassword) {

        message.textContent = "Please enter username and password.";
        message.className = "message error";

        return;
    }

    // Retrieve user details from Local Storage
    const storedUser = localStorage.getItem("registeredUser");

    if (!storedUser) {

        message.textContent =
            "No registered account found. Please register first.";

        message.className = "message error";

        return;
    }

    let user;

    try {
        user = JSON.parse(storedUser);
    } catch (error) {

        message.textContent = "Invalid stored account data.";

        message.className = "message error";

        return;
    }

    // Validate credentials
    if (
        enteredUsername === user.username &&
        enteredPassword === user.password
    ) {

        // Store login session
        sessionStorage.setItem(
            "loggedInUser",
            JSON.stringify({
                username: user.username
            })
        );

        // Display success message
        message.textContent = "Login successful! Redirecting...";

        message.className = "message success";

        // Navigate to home page
        setTimeout(function () {
            window.location.href = "home.html";
        }, 1000);

    } else {

        message.textContent =
            "Invalid username or password!";

        message.className = "message error";

    }

});
