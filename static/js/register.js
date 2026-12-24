
async function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let message = document.getElementById("message");

    if (password.length < 8) {
        message.innerText = "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.innerText = "Passwords do not match.";
        return;
    }

    try {
        let response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        let result = await response.json();

        message.innerText = result.message;

        if (response.ok) {
            document.querySelector("form").reset();

            setTimeout(function () {
                window.location.href = "/login";
            }, 1000);
        }

    } catch (error) {
        message.innerText = "Unable to connect to server.";
    }
}

/* ==============================
   COMFORT MODE - TAKECARE
================================ */

document.addEventListener("DOMContentLoaded", function () {

    const comfortButton = document.getElementById("comfortToggle");

    // Get previously saved preference
    let comfortEnabled =
        localStorage.getItem("comfortMode") === "true";

    // Apply Comfort Mode
    function applyComfortMode() {

        document.body.classList.toggle(
            "comfort-mode",
            comfortEnabled
        );

        if (comfortButton) {
            comfortButton.innerHTML = comfortEnabled
                ? "✓ Comfort Mode ON"
                : "👓 Comfort Mode";
        }
    }

    // Apply saved setting when page loads
    applyComfortMode();

    // Toggle Comfort Mode
    if (comfortButton) {

        comfortButton.addEventListener("click", function () {

            comfortEnabled = !comfortEnabled;

            localStorage.setItem(
                "comfortMode",
                comfortEnabled
            );

            applyComfortMode();

        });
    }

});

