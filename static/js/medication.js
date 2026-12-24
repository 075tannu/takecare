// Get saved medicines from local storage
let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
// Add a new medicine
function addMedicine() {
    let name = document.getElementById("medicineName").value.trim();
    let dosage = document.getElementById("dosage").value.trim();
    let timing = document.getElementById("timing").value;
    let reminder = document.getElementById("reminderTime").value;
    // Check if all fields are filled
    if (name === "" || dosage === "" || timing === "" || reminder === "") {
        alert("Please fill all the fields.");
        return;
    }
    // Create medicine object
    let medicine = {
        id: Date.now(),
        name: name,
        dosage: dosage,
        timing: timing,
        reminder: reminder,
        lastNotified: ""
    };
    // Add medicine to array
    medicines.push(medicine);
    // Save in local storage
    saveMedicines();
    // Display updated list
    displayMedicines();
    // Clear input fields
    document.getElementById("medicineName").value = "";
    document.getElementById("dosage").value = "";
    document.getElementById("timing").value = "";
    document.getElementById("reminderTime").value = "";

    // Ask permission for browser notifications
    if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission();
    }
}
// Save medicines
function saveMedicines() {
    localStorage.setItem("medicines", JSON.stringify(medicines));
}
// Display medicines
function displayMedicines() {
    let container = document.getElementById("medicineContainer")
    container.innerHTML = "";
    if (medicines.length === 0) {
        container.innerHTML = '<p class="empty">No medicines added yet.</p>';
        return;
    }
    medicines.forEach(function(medicine) {
        let card = document.createElement("div");
        card.className = "medicine-card";
        let heading = document.createElement("h3");
        heading.innerText = medicine.name;
        let dose = document.createElement("p");
        dose.innerText = "Dosage: " + medicine.dosage;
        let time = document.createElement("p");
        time.innerText = "Timing: " + medicine.timing;
        let reminder = document.createElement("p");
        reminder.innerText = "Reminder: " + medicine.reminder;
        let deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = function() {
            deleteMedicine(medicine.id);
        };
        card.appendChild(heading);
        card.appendChild(dose);
        card.appendChild(time);
        card.appendChild(reminder);
        card.appendChild(deleteButton);
        container.appendChild(card);
    });
}
// Delete a medicine
function deleteMedicine(id) {
    medicines = medicines.filter(function(medicine) {
        return medicine.id !== id;
    });

    saveMedicines();
    displayMedicines();
}
// Check medicine reminders
function checkReminders() {
    if (!("Notification" in window) ||
        Notification.permission !== "granted") {
        return;
    }
    let now = new Date();
    let currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");
    let today = now.toDateString();
    medicines.forEach(function(medicine) {
        if (medicine.reminder === currentTime &&
            medicine.lastNotified !== today) {
            new Notification("Medicine Reminder", {
                body: "Time to take " + medicine.name +
                      " (" + medicine.dosage + ")"
            });
            medicine.lastNotified = today;
        }
    });
    saveMedicines();
}
// Show saved medicines when page opens
displayMedicines();
// Check reminders every 30 seconds
setInterval(checkReminders, 30000);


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

