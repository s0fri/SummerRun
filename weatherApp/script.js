const ApiKey = "15d6835a24653275046e6b9905dabe76";
const ApiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");


const weatherIcon = document.querySelector(".weather-icon")


async function checkWeather(city) {
    const response = await fetch(ApiUrl + city + `&appid=${ApiKey}`);
    
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";

    }


    var data = await response.json();
    const temp = Math.round(data.main.temp);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = temp + "°C";
    document.querySelector(".midity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "Km/h";

    if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "images/cloudy.png" 
    } else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "images/clear.png" 
    } else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "images/rain.png" 
    } else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "images/drizzle.png" 
    } else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "images/mist.png" 
    }

    document.querySelector(".weather").style.display="block"  
    
}

function toCelsius(temp) {
    return ((temp - 32) * 5) / 9;
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});
const searchDir = document.querySelector(".search input");

searchBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
        searchBox.value = "";
    }
});
window.addEventListener("load", () => {
    const lastCity = localStorage.getItem("lastCity");

    if (lastCity) {
        searchBox.value = lastCity;
        checkWeather(lastCity);
    }
});
