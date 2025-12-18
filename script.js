let latitudeInput = document.getElementById("latitude");
let longitudeInput = document.getElementById("longitude");
let weatherDiv = document.getElementById("weather");
let resultDiv = document.getElementById("result");
let button = document.getElementById("button");
button.addEventListener("click",async function() {
    let latitude = latitudeInput.value;
    let longitude = longitudeInput.value
    if (!latitude || !longitude) {
        weatherDiv.innerHTML = "Please enter both latitude and longitude.";
        return;
    }
    let apiurl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,sunset,sunrise,temperature_2m_min&hourly=temperature_2m,rain,snowfall,showers,relative_humidity_2m,weather_code,wind_speed_10m,wind_speed_80m,wind_speed_120m,wind_gusts_10m&current=temperature_2m,rain,relative_humidity_2m,apparent_temperature&temperature_unit=fahrenheit&windspeed_unit=kmh&precipitation_unit=inch&timezone=auto&current_weather=true`;
 let response = await fetch(apiurl);
 let data = await response.json();
 console.log(data);
 resultDiv.innerHTML = `
    <p>Temperature: ${data.current_weather.temperature}°F</p>
    <p>Wind Speed: ${data.current_weather.windspeed} km/h</p>
    <p>Wind Direction: ${data.current_weather.winddirection}°</p>
    <p>Weather Code: ${data.current_weather.weathercode}</p>
    <p>Time: ${data.current_weather.time}</p>
    <p>Sunrise: ${data.daily.sunrise[0]}</p>
    <p>Sunset: ${data.daily.sunset[0]}</p>
    <p>Max Temperature Today: ${data.daily.temperature_2m_max[0]}°F</p>
    <p>Min Temperature Today: ${data.daily.temperature_2m_min[0]}°F</p>
    <p>Rain Today: ${data.hourly.rain.slice(0,24).reduce((a,b) => a + b, 0).toFixed(2)} inches</p>
    <p>Snowfall Today: ${data.hourly.snowfall.slice(0,24).reduce((a,b) => a + b, 0).toFixed(2)} inches</p>
    <p>Apparent Temperature Now: ${data.current_weather.apparent_temperature}°F</p>
    <p>Wind Gusts Now: ${data.current_weather.wind_gusts_10m} km/h</p>
    <p>Weather Code Now: ${data.current_weather.weather_code}</p>
    <p>Wind Speed at 80m Now: ${data.current_weather.wind_speed_80m} km/h</p>
    <p>Wind Speed at 120m Now: ${data.current_weather.wind_speed_120m} km/h</p>
    <p>Showers Today: ${data.hourly.showers.slice(0,24).reduce((a,b) => a + b, 0).toFixed(2)} inches</p>
    <p>Precipitation Today: ${(data.hourly.rain.slice(0,24).reduce((a,b) => a + b, 0) + data.hourly.snowfall.slice(0,24).reduce((a,b) => a + b, 0)).toFixed(2)} inches</p>
    <p>Relative Humidity Today: ${(data.hourly.relative_humidity_2m.slice(0,24).reduce((a,b) => a + b, 0)/24).toFixed(2)}%</p>
    <p>Temperature Now: ${data.current_weather.temperature_2m}°F</p>
    <p>Rain Now: ${data.current_weather.rain} inches</p>

 `;

});



