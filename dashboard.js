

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
