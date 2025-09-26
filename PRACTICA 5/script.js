const apiKey = "920a0cd40bd334b9c48932aa12097375"; // Reemplaza con tu API Key de OpenWeatherMap
const weatherInfo = document.getElementById("weatherInfo");
const errorMsg = document.getElementById("errorMsg");
const loading = document.getElementById("loading");

// ----- Detectar ubicación con Geolocalización -----
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(success, error);
} else {
  errorMsg.textContent = "Tu navegador no soporta geolocalización.";
}

// Si el usuario da permiso → obtener clima por coordenadas
function success(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  getWeatherByCoords(lat, lon);
}

// Si el usuario niega permiso
function error() {
  errorMsg.textContent = "No se pudo acceder a tu ubicación. Busca una ciudad.";
}

// ----- Buscar ciudad manualmente -----
function searchCity() {
  const city = document.getElementById("cityInput").value;
  if (city) {
    getWeatherByCity(city);
  }
}

// ----- Fetch clima por coordenadas -----
function getWeatherByCoords(lat, lon) {
  loading.style.display = "block";
  fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=es`)
    .then(res => res.json())
    .then(data => {
      loading.style.display = "none";
      displayWeather(data);
    })
    .catch(() => {
      errorMsg.textContent = "Error al obtener el clima.";
      loading.style.display = "none";
    });
}

// ----- Fetch clima por ciudad -----
function getWeatherByCity(city) {
  loading.style.display = "block";
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`)
    .then(res => res.json())
    .then(data => {
      loading.style.display = "none";
      if (data.cod === "404") {
        errorMsg.textContent = "Ciudad no encontrada. Intenta con otro nombre.";
      } else {
        displayWeather(data);
      }
    })
    .catch(() => {
      errorMsg.textContent = "Error al obtener el clima.";
      loading.style.display = "none";
    });
}

// ----- Mostrar clima en pantalla -----
function displayWeather(data) {
  errorMsg.textContent = "";
  const temp = Math.round(data.main.temp);
  const feels = Math.round(data.main.feels_like);
  const humidity = data.main.humidity;
  const wind = data.wind.speed;
  const desc = data.weather[0].description;
  const icon = data.weather[0].main.toLowerCase();

  weatherInfo.innerHTML = `
    <div class="weather-icon">${getIcon(icon)}</div>
    <h3>${data.name}, ${data.sys.country}</h3>
    <p>${desc}</p>
    <p>🌡️ ${temp}°C (Sensación: ${feels}°C)</p>
    <p>💧 Humedad: ${humidity}%</p>
    <p>💨 Viento: ${wind} m/s</p>
  `;

  changeBackground(icon);
}

// ----- Íconos según el clima -----
function getIcon(icon) {
  switch(icon) {
    case "clear": return "☀️";
    case "clouds": return "☁️";
    case "rain": return "🌧️";
    case "snow": return "❄️";
    default: return "🌍";
  }
}

// ----- Fondo dinámico según clima -----
function changeBackground(icon) {
  switch(icon) {
    case "clear": document.body.style.background = "linear-gradient(to bottom, #3498db, #2ecc71)"; break;
    case "clouds": document.body.style.background = "linear-gradient(to bottom, #95a5a6, #7f8c8d)"; break;
    case "rain": document.body.style.background = "linear-gradient(to bottom, #2c3e50, #3498db)"; break;
    case "snow": document.body.style.background = "linear-gradient(to bottom, #ecf0f1, #bdc3c7)"; break;
    default: document.body.style.background = "linear-gradient(to bottom, #4a69bd, #6a89cc)";
  }
}