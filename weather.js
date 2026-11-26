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

  if (response.status === 404) {
    throw new Error('Місто «' + city + '» не знайдено. Перевірте назву, вона має бути латиницею.');
  }
  if (response.status === 401) {
    throw new Error('API відхилив ключ (401). Новий ключ OpenWeatherMap активується до кількох годин.');
  }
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
    <div class="place">
      <div>
        <h2>${data.name}, ${data.sys.country}</h2>
        <p class="desc">${description}</p>
      </div>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="">
    </div>
    <dl class="readings">
      <div class="main"><dt>Температура</dt><dd class="temp">${temperature}<small>°C</small></dd></div>
      <div><dt>Вологість</dt><dd>${humidity} %</dd></div>
      <div><dt>Швидкість вітру</dt><dd>${windSpeed} м/с</dd></div>
    </dl>
    <p class="time">Дані оновлено: ${time}</p>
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
    weatherDiv.innerHTML = '<p class="error">' + error.message + '</p>';
  } finally {
    button.disabled = false;
  }
});

// Пошук також по натисканню Enter у полі міста
cityInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') button.click();
});
