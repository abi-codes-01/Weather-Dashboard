const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const city = document.getElementById("city");
const description = document.getElementById("description");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const error = document.getElementById("error");

const cities = {
    coimbatore: { name: "Coimbatore", latitude: 11.0168, longitude: 76.9558 },
    chennai: { name: "Chennai", latitude: 13.0827, longitude: 80.2707 },
    bangalore: { name: "Bangalore", latitude: 12.9716, longitude: 77.5946 },
    mumbai: { name: "Mumbai", latitude: 19.0760, longitude: 72.8777 },
    delhi: { name: "Delhi", latitude: 28.7041, longitude: 77.1025 },
    london: { name: "London", latitude: 51.5072, longitude: -0.1276 },
    tokyo: { name: "Tokyo", latitude: 35.6762, longitude: 139.6503 }
};

async function getWeather(cityName) {
    try {
        error.textContent = "";
        weatherCard.classList.add("hidden");

        const selectedCity = cities[cityName.toLowerCase()];

        if (!selectedCity) {
            throw new Error("City not found. Try Coimbatore, Chennai, Bangalore, Mumbai, Delhi, London, or Tokyo.");
        }

        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const data = await response.json();

        displayWeather(data, selectedCity.name);

    } catch (err) {
        error.textContent = err.message;
    }
}

function displayWeather(data, cityName) {
    city.textContent = cityName;
    description.textContent = getWeatherDescription(data.current.weather_code);
    temperature.textContent = data.current.temperature_2m + " °C";
    humidity.textContent = data.current.relative_humidity_2m + " %";
    wind.textContent = data.current.wind_speed_10m + " km/h";

    weatherCard.classList.remove("hidden");
}

function getWeatherDescription(code) {
    if (code === 0) return "Clear sky";
    if (code >= 1 && code <= 3) return "Partly cloudy";
    if (code === 45 || code === 48) return "Foggy";
    if (code >= 51 && code <= 67) return "Drizzle";
    if (code >= 71 && code <= 77) return "Snow";
    if (code >= 80 && code <= 82) return "Rain showers";
    if (code >= 95) return "Thunderstorm";
    return "Weather condition available";
}

searchBtn.addEventListener("click", function () {
    const cityName = cityInput.value.trim();

    if (cityName === "") {
        error.textContent = "Please enter a city name.";
        weatherCard.classList.add("hidden");
        return;
    }

    getWeather(cityName);
});

cityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});