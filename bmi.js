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