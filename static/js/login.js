
async function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    try {
        let response = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        let result = await response.json();

        message.innerText = result.message;

        if (response.ok) {
            setTimeout(function () {
                window.location.href = "/dashboard";
            }, 700);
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

