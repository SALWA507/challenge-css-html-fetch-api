const API_KEY = "bee6b5fb7d3d746ca75266f8dd450680";  

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const img = document.getElementById("img");

const tempMain = document.querySelector(".temp-main");
const tempRange = document.querySelector(".temp-range");
const cityName = document.querySelector(".city-name");



searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});



function getWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        .then(res => {
            if (!res.ok) {
                alert("City not found!");
                throw new Error("City not found");
            }
            return res.json();
        })
        .then(data => {
            updateWeatherUI(data);
        })
        .catch(err => console.error(err));
}



function updateWeatherUI(data) {
    const temp = Math.round(data.main.temp);
    const tempMin = Math.round(data.main.temp_min);
    const tempMax = Math.round(data.main.temp_max);

    tempMain.textContent = `${temp}°C`;
    tempRange.textContent = `${tempMax}° / ${tempMin}°`;
    cityName.textContent = data.name;
     img.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}
