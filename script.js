let latitudeInput = document.getElementById("latitude");
let longitudeInput = document.getElementById("longitude");
let weatherDiv = document.getElementById("weather");
let resultDiv = document.getElementById("result");
let button = document.getElementById("onclick");
button.addEventListener("click", function() {
    let latitude = latitudeInput.value;
    let longitude = longitudeInput.value
    if (!latitude || !longitude) {
        weatherDiv.innerHTML = "Please enter both latitude and longitude.";
        return;
    }
    let apiurl = ""
});



