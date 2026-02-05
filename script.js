// 1. Configuration - Get your API key from openweathermap.org
const apiKey = "YOUR_API_KEY_HERE"; 
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

// 2. The function to fetch weather
async function checkWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    const response = await fetch(url);
    console.log(response.status); // Add this! 404 = City not found, 401 = API Key error

    if (response.status == 404) {
        alert("Invalid city name. Please try again.");
    } else if (response.status == 401) {
        alert("API Key is not active yet. Wait 1-2 hours.");
    } else {
        const data = await response.json();
        // ... rest of your code ...
    }
}

// 4. Event Listener for the button
searchBtn.addEventListener("click", () => {
    const city = cityInput.value;
    if (city) {
        checkWeather(city);
    } else {
        alert("Please enter a city name");
    }
});