// Ключ API, отриманий в особистому кабінеті OpenWeatherMap
const API_KEY = 'a1214633bb74c2bfa68b5e2c0ad2c893';

const button = document.getElementById('getWeather');
const cityInput = document.getElementById('city');
const weatherDiv = document.getElementById('weather');

// 1. Запит до API за допомогою fetch
async function getWeather(city) {
  const url = 'https://api.openweathermap.org/data/2.5/weather'
    + '?q=' + encodeURIComponent(city)
    + '&appid=' + API_KEY
    + '&units=metric'   // температура в °C, вітер у м/с
    + '&lang=ua';       // опис погоди українською

  const response = await fetch(url);
  const data = await response.json(); // 2. Розбираємо відповідь як JSON

  if (!response.ok) {
    throw new Error(data.message || ('HTTP ' + response.status));
  }
  return data;
}

// 3. Відображення даних на сторінці (маніпуляції DOM)
function showWeather(data) {
  const temperature = Math.round(data.main.temp);
  const humidity = data.main.humidity;
  const windSpeed = data.wind.speed;
  const description = data.weather[0].description;
  const icon = data.weather[0].icon;
  const time = new Date(data.dt * 1000).toLocaleString('uk-UA');

  weatherDiv.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <div class="desc">
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
      <span>${description}</span>
    </div>
    <div class="grid">
      <div class="card">
        <div class="label">Температура</div>
        <div class="value">${temperature} °C</div>
      </div>
      <div class="card">
        <div class="label">Вологість</div>
        <div class="value">${humidity} %</div>
      </div>
      <div class="card">
        <div class="label">Швидкість вітру</div>
        <div class="value">${windSpeed} м/с</div>
      </div>
    </div>
    <div class="time">Дані оновлено: ${time}</div>
  `;
}

// Обробник натискання кнопки
button.addEventListener('click', async () => {
  const city = cityInput.value.trim() || 'London';
  button.disabled = true;
  weatherDiv.innerHTML = '<p class="hint">Завантаження...</p>';
  try {
    const data = await getWeather(city);
    showWeather(data);
  } catch (error) {
    weatherDiv.innerHTML = '<p class="error">Помилка: ' + error.message + '</p>';
  } finally {
    button.disabled = false;
  }
});

// Пошук також по натисканню Enter у полі міста
cityInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') button.click();
});
