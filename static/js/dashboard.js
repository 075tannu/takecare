

async function loadDashboard() {
    try {
        let response = await fetch("/api/me");

        if (!response.ok) {
            window.location.href = "/login";
            return;
        }

        let user = await response.json();

        document.getElementById("welcomeMessage").innerText =
            "Welcome, " + user.name + "!";

    } catch (error) {
        window.location.href = "/login";
    }
}

async function logoutUser() {
    await fetch("/api/logout", {
        method: "POST"
    });

    window.location.href = "/login";
}

loadDashboard();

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

