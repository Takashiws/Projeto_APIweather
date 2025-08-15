//variaveis e seleção de eventos
const apiKey = "c84cfa27e62b1773bb3cec7acfe45713";


const cityInput = document.querySelector("#city-input")
const searchBtn = document.querySelector("#search")

const cityElement = document.querySelector("#city")
const countryElement = document.querySelector("#country-flag")
const tempElement = document.querySelector("#temperature span")
const descElement = document.querySelector("#description")
const iconElement = document.querySelector("#wheater-icon")
const humidityElement = document.querySelector("#humidity span")
const windElement = document.querySelector("#wind span")
const weatherContainer = document.querySelector("#box-weather")




//funções

const getWeatherData = async (city) => {

    const apiWheaterURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=pt_br`

    const res = await fetch(apiWheaterURL)
    const data = await res.json()

    return data

   
}

const showWeatherData = async (city) => {
    const data = await getWeatherData(city)

    cityElement.innerHTML = data.name
    tempElement.innerHTML = parseInt(data.main.temp)
    descElement.innerHTML = data.weather[0].description
    iconElement.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`
    // countryElement.src = `https://flagsapi.com/${data.sys.country}/shiny/64.png`
    const country = data.sys.country
    const apiCountryURL =  `https://flagsapi.com/${country}/shiny/64.png`
    countryElement.setAttribute("src", apiCountryURL)
    humidityElement.innerHTML = `${data.main.humidity}%`
    windElement.innerHTML = `${data.wind.speed}km/h`

    weatherContainer.classList.remove("hidden")
    // weatherContainer.classList.add("hidden")
}




//eventos


searchBtn.addEventListener("click", () => {

    const city = cityInput.value

    showWeatherData(city)

    cityInput.value = null

})

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {

        const city = cityInput.value

        showWeatherData(city)

        cityInput.value = null
    }

})
