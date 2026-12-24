
async function loadProfile() {
    try {
        let response = await fetch("/api/profile");

        if (!response.ok) {
            window.location.href = "/login";
            return;
        }

        let profile = await response.json();

        document.getElementById("name").value = profile.name;
        document.getElementById("email").value = profile.email;
        document.getElementById("age").value = profile.age || "";
        document.getElementById("gender").value = profile.gender || "";
        document.getElementById("bloodGroup").value =
            profile.blood_group || "";
        document.getElementById("emergencyContact").value =
            profile.emergency_contact || "";

    } catch (error) {
        alert("Unable to load profile.");
    }
}


async function saveProfile(event) {
    event.preventDefault();

    let age = document.getElementById("age").value;

    if (age !== "" && (Number(age) < 1 || Number(age) > 120)) {
        alert("Please enter a valid age.");
        return;
    }

    let profile = {
        age: age,
        gender: document.getElementById("gender").value,
        bloodGroup: document.getElementById("bloodGroup").value,
        emergencyContact:
            document.getElementById("emergencyContact").value.trim()
    };

    try {
        let response = await fetch("/api/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profile)
        });

        let result = await response.json();

        document.getElementById("message").innerText = result.message;

    } catch (error) {
        document.getElementById("message").innerText =
            "Unable to save profile.";
    }
}


async function logoutUser() {
    await fetch("/api/logout", {
        method: "POST"
    });

    window.location.href = "/login";
}


loadProfile();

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


