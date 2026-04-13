const redlight = document.getElementById("redLight")
const yellowlight = document.getElementById("yellowLight")
const greenlight = document.getElementById("greenLight")
const statusText = document.getElementById("status")

//global variable
let currentlight = 0;
let timer = null;//store interval id

function showLight(lightName){
    redlight.classList.remove("active")
    yellowlight.classList.remove("remove")
    greenlight.classList.remove("active")

    if (lightName === "red") {
        redlight.classList.add("active")
        statusText.textContent = "Stop - Red Light"

    } else if (lightName === "yellow") {
        yellowlight.classList.add("active")
        statusText.textContent = "Hold - Yellow Light"
    } else if (lightName === "green"){
        greenlight.classList.add("active")
        statusText.textContent = "Go! - Green Light"
    }
}

function startTrafficLight() {
    if (timer !== null) {
        returns;
    }

    showLight("red")
    timer = setInterval(function(){
        currentlight++;
        
        if (currentlight > 2){
            currentlight=0;
        }

        if (currentlight === 0){
            showLight("red")
        }else if (currentlight === 1){
            showLight("yellow")
        }else if (currentlight === 2){
            showLight("green")
        }
    }, 2000);


}

function stopTrafficLight(){
clearInterval(timer);
timer = null;
statusText.textContent="Traffic light Stopped"
}