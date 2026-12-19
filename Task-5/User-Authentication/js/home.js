
// Retrieve login session from Session Storage
const loggedInUser = sessionStorage.getItem("loggedInUser");

// Prevent unauthorized access
if (!loggedInUser) {

    window.location.replace("login.html");

} else {

    try {

        const session = JSON.parse(loggedInUser);

        // Retrieve registered user details
        const storedUser = localStorage.getItem("registeredUser");

        if (!storedUser) {
            sessionStorage.removeItem("loggedInUser");
            window.location.replace("login.html");
        } else {

            const user = JSON.parse(storedUser);

            // Verify session matches registered account
            if (session.username !== user.username) {

                sessionStorage.removeItem("loggedInUser");

                window.location.replace("login.html");

            } else {

                // Display personalized information
                document.getElementById("welcomeMessage").textContent =
                    "Welcome, " + user.fullName + "!";

                document.getElementById("displayName").textContent =
                    user.fullName;

                document.getElementById("displayUsername").textContent =
                    user.username;

                document.getElementById("displayEmail").textContent =
                    user.email;

            }
        }

    } catch (error) {

        sessionStorage.removeItem("loggedInUser");

        window.location.replace("login.html");

    }

}

// Logout functionality
const logoutButton = document.getElementById("logoutBtn");

logoutButton.addEventListener("click", function () {

    // Remove login session
    sessionStorage.removeItem("loggedInUser");

    // Clear remaining session storage
    sessionStorage.clear();

    // Redirect to login page
    window.location.replace("login.html");

});
