
// DOM Selectors
const registerForm = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const message = document.querySelector("#message");

// Display messages using DOM manipulation
function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type;
}

// Property way: onchange event
password.onchange = function () {
    console.log("Password field changed");
};

// Property way: onmouseover event
registerForm.onmouseover = function () {
    registerForm.style.transition = "0.3s";
};

// Event listener: keyboard event
username.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        console.log("Enter key pressed in username");
    }
});

// Event listener: mouse event
registerForm.addEventListener("mouseenter", function () {
    registerForm.style.opacity = "0.98";
});

registerForm.addEventListener("mouseleave", function () {
    registerForm.style.opacity = "1";
});

// Form submission event
registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Reading input values
    const nameValue = fullName.value.trim();
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const confirmValue = confirmPassword.value;

    // Validate empty fields
    if (
        !nameValue ||
        !usernameValue ||
        !emailValue ||
        !passwordValue ||
        !confirmValue
    ) {
        showMessage("Please fill in all fields.", "error");
        return;
    }

    // Validate username
    if (/\s/.test(usernameValue)) {
        showMessage("Username cannot contain spaces.", "error");
        return;
    }

    // Validate password length
    if (passwordValue.length < 6) {
        showMessage(
            "Password must contain at least 6 characters.",
            "error"
        );
        return;
    }

    // Check password matching
    if (passwordValue !== confirmValue) {
        showMessage(
            "Password and Confirm Password do not match!",
            "error"
        );
        return;
    }

    // Get existing registration
    const existingUser = localStorage.getItem("registeredUser");

    if (existingUser) {
        try {
            const user = JSON.parse(existingUser);

            if (user.username.toLowerCase() ===
                usernameValue.toLowerCase()) {

                showMessage(
                    "Username already exists!",
                    "error"
                );
                return;
            }

            if (user.email.toLowerCase() ===
                emailValue.toLowerCase()) {

                showMessage(
                    "Email already registered!",
                    "error"
                );
                return;
            }

        } catch (error) {
            showMessage(
                "Stored account data is invalid. Remove the old demo account first.",
                "error"
            );
            return;
        }
    }

    // Create user object
    const user = {
        fullName: nameValue,
        username: usernameValue,
        email: emailValue,
        password: passwordValue
    };

    // Store user details in Local Storage
    localStorage.setItem(
        "registeredUser",
        JSON.stringify(user)
    );

    // innerHTML demonstration
    message.innerHTML = "Registration successful! Redirecting to login...";

    message.className = "message success";

    // Create HTML element dynamically
    const successElement = document.createElement("p");

    successElement.textContent = "Your account has been created.";

    successElement.style.color = "green";

    registerForm.appendChild(successElement);

    // Automatically navigate to login page
    setTimeout(function () {
        window.location.href = "login.html";
    }, 1500);

});

// Remove specific stored account
document.getElementById("clearAccount").addEventListener(
    "click",
    function () {

        localStorage.removeItem("registeredUser");

        showMessage(
            "Saved demo account removed successfully.",
            "success"
        );

    }
);

// Inline attribute event handler demonstration
function showRegistrationInfo() {
    console.log("Registration form is active.");
}

// localStorage.clear() demonstration
// Run manually in browser console when needed:
// localStorage.clear();
