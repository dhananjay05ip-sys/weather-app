const weatherform = document.querySelector(".weatherform");
const cityinput = document.querySelector(".cityinput");
const card = document.querySelector(".card");
const apikey = "d5b4422e2890a86e53c826628a92deaa";

weatherform.addEventListener("submit", async event => {
    event.preventDefault();

    const city = cityinput.value.trim();

    if (city) {
        try {
            const weatherdata = await getweatherdata(city);
            displayweatherinfo(weatherdata);
        }
        catch (error) {
            console.error(error);
            displayerror("City not found 😔");
        }
    } else {
        displayerror("Please enter a city name 🙄");
    }
});

async function getweatherdata(city) {
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;

    const response = await fetch(apiurl);

    if (!response.ok) {
        throw new Error("Could not fetch weather data");
    }
    return await response.json();
}

function displayweatherinfo(data) {
    const {
        name: city,
        main: { temp, humidity },
        weather: [{ description, id }]
    } = data;

    card.textContent = "";
    card.style.display = "flex";
    card.style.flexDirection = "column";
    card.style.alignItems = "center";
    card.classList.remove("errorCard");

    card.classList.add("weatherCard"); // Styling class ✅

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");

    card.className = "card weatherCard";


    card.appendChild(cityDisplay);
    card.appendChild(descDisplay);      // ← Moved up (was 4th)
    card.appendChild(weatherEmoji);     // ← Moved up (was 5th)
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
}

function getWeatherEmoji(weatherid) {
    switch (true) {
        case (weatherid >= 200 && weatherid < 300): return "⛈️"; // Thunderstorm
        case (weatherid >= 300 && weatherid < 400): return "🌦️"; // Drizzle
        case (weatherid >= 500 && weatherid < 600): return "🌧️"; // Rain
        case (weatherid >= 600 && weatherid < 700): return "❄️"; // Snow
        case (weatherid >= 700 && weatherid < 800): return "🌫️"; // Foggy
        case (weatherid === 800): return "☀️"; // Clear sky
        case (weatherid >= 801 && weatherid < 810): return "☁️"; // Clouds
        default: return "🌍";
    }
}

function displayerror(message) {
    card.textContent = "";
    card.style.display = "flex";
    card.classList.add("errorCard"); // Different style ✅

    const errordisplay = document.createElement("p");
    errordisplay.textContent = message;
    errordisplay.classList.add("errorText");

    card.className = "card errorCard";


    card.appendChild(errordisplay);
}