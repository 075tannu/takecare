function CalculateBMI(){
    let weight=Number(document.getElementById("weight").value);
    let height=Number(document.getElementById("height").value);
    let unit= document.getElementById("heightUnit").value;
    if(weight<=0 || height<=0){
        document.getElementById("result").innerText =
            "Please enter valid height and weight.";
        return;          
    }

    let heightInMetres;
    let inches=Number(document.getElementById("inches").value);
    if(unit=="cm"){
        heightInMetres=height/100;
    }

    else if (unit=="m"){
        heightInMetres = height;
    }

    else if(unit=="ft"){
        heightInMetres=(height*12+ inches)*0.0254
    }

   
    let bmi=weight/(heightInMetres*heightInMetres);
    document.getElementById("result").innerText=
        "Your BMI is: "+ bmi.toFixed(2);

}

function changeHeightUnit(){
    let unit=document.getElementById("heightUnit").value;
    let inchesInput= document.getElementById("inches");

    if(unit=="ft"){
        inchesInput.style.display="block";
    }

    else{
        inchesInput.style.display="none";
        inchesInput.value="";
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
