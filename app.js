const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const F_BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";
const API_KEY = "fb6035216fbf4d415fb991015dcbdc4c";
const input = document.querySelector("input");
const Button = document.querySelector("button");
const CardDiv = document.getElementById("CardDiv");
const locationButton = document.getElementById("location");
const ForeCast = document.getElementById("Forecast");
const close = document.querySelector(".close");
import { showModal, removeModal, closeHandler } from "./utils/modal.js";
const weekDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const fetcherData = async (url) => {
  try {
    const result = await fetch(url);
    const res = await result.json();
    if (+res.cod === 200) {
      return res;
    } else {
      showModal(res.message);
    }
  } catch (error) {
    console.log(error);
  }

  data();
};
const fetcherForecastData = async (url) => {
  try {
    const result = await fetch(url);
    const res = await result.json();
    if (+res.cod === 200) {
      return res;
    } else {
      showModal(res.message);
    }
  } catch (error) {
    console.log(error);
  }
};
const clickHandler = async () => {
  let inputValue = input.value;
  const URL = `${BASE_URL}?q=${inputValue}&appid=${API_KEY}&units=metric`;
  const ForecastURL = `${F_BASE_URL}?q=${inputValue}&appid=${API_KEY}&units=metric`;
  if (inputValue) {
    const data = await fetcherData(URL);
    const ForecastData = await fetcherForecastData(ForecastURL);
    showCard(data);
    showForecastCard(ForecastData);
    input.value = "";
  } else {
    showModal("plese enter city name");
  }
};
const positionCallback = async (position) => {
  const { coords } = position;
  const lat = coords.latitude;
  const lon = coords.longitude;
  const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  const F_url = `${F_BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  const CurrentData = await fetcherData(url);
  const CurrentForecastData = await fetcherForecastData(F_url);
  showCard(CurrentData);
  showForecastCard(CurrentForecastData);
};
const errorCallback = (position) => {
  console.log(position);
};

const loacationHandler = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(positionCallback, errorCallback);
  } else {
    alert("Your browser does not support geolocation");
  }
};

const showCard = (data) => {
  const { name, sys, main, weather } = data;
  CardDiv.innerHTML = `
  <h1>${name}, ${sys.country}</h1>
  <div id="main">
    <img alt="weather_icon" src="https://openweathermap.org/img/w/${
      weather[0].icon
    }.png"/>
     <span>${weather[0].main}</span>
     <p>${Math.round(main.temp)}℃</p>
  </div>
  <div id="info">
    <p> Humidity:<span> ${main.humidity}%</span></p>
    <p> Wind speed:<span> ${data.wind.speed} m/s</span></p>
  </div>
  `;
};
const showForecastCard = (data) => {
  ForeCast.innerHTML = "";
  data = data.list.filter((obj) => obj.dt_txt.endsWith("12:00:00"));
  console.log(data);
  data.forEach((i) => {
    const ForeCastjsx = `
    <div>
      <img alt="weather_icon" src="https://openweathermap.org/img/w/${
        i.weather[0].icon
      }.png"/>
      <h3>${weekDays[new Date(i.dt * 1000).getDay()]}</h3>
      <p>${Math.round(i.main.temp)}℃</p>
      <span>${i.weather[0].main}</span>
    </div>`;
    ForeCast.insertAdjacentHTML("beforeend", ForeCastjsx);
  });
};

Button.addEventListener("click", clickHandler);
locationButton.addEventListener("click", loacationHandler);
close.addEventListener("click", removeModal);
window.addEventListener("click", closeHandler);
