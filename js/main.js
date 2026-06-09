const apiKey = "02a54469bfa013125d9791c4181f0807";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();
    console.log(data)

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " Km/h";

    if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "img/cloud.png";
    }
    else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "img/clear.jpeg";
    }
    else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "img/rain.jpeg";
    }

    else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "img/weather.png";
    }
}



    searchBtn.addEventListener("click", () => {
        checkWeather(searchBox.value);
    });