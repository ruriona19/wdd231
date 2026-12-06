const currentTemp = document.getElementById('current-temp');
const weatherFigure = document.querySelector(".weather-condition");
const captionDesc = weatherFigure.querySelector("figcaption");
const myLat = -17.34809;
const myLon = -66.1895;
const apiKey = "4805fb3c9a3f5182f4b8f3fa6d5faa4d";

const url = `https://api.openweathermap.org/data/2.5/weather?lat=${myLat}&lon=${myLon}&appid=${apiKey}&units=metric`;

async function fetchWeatherData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`OpenWeatherMap request failed: ${response.status}`);
    }

    return response.json();
}

async function apiFetch() {
    try {
        const currentData = await fetchWeatherData(url);
        displayCurrentResults(currentData);
    } catch (error) {
        console.error("Could not load weather data:", error);
    }
}

apiFetch();

function displayCurrentResults(weatherData) {
    currentTemp.innerHTML = `<strong>${weatherData.main.temp.toFixed(0)}&deg;C</strong>`;
    const iconsrc = `https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`;
    const desc = weatherData.weather[0].description;
    const icon = document.createElement("img");
    icon.id = "weather-icon";
    icon.src = iconsrc;
    icon.alt = "";

    weatherFigure.replaceChildren(icon, captionDesc);
    captionDesc.textContent = desc;
}