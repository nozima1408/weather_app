const coordinates = {
  tashkent: { lat: 41.3111, lon: 69.2797 },
  samarkand: { lat: 39.6542, lon: 66.9597 },
  bukhara: { lat: 39.7747, lon: 64.4286 },
  andijan: { lat: 40.7821, lon: 72.3442 },
  namangan: { lat: 41.0, lon: 71.6726 },
  fergana: { lat: 40.3734, lon: 71.7978 },
  nukus: { lat: 42.46, lon: 59.6 },
  khiva: { lat: 41.3783, lon: 60.3639 },
  qarshi: { lat: 38.8606, lon: 65.789 },
  termez: { lat: 37.2242, lon: 67.2783 },
};

const weatherBox = document.getElementById("weatherBox");
const srchInp = document.getElementById("srchInp");
const form = document.getElementById("srchForm");

async function getWeather(cityName) {
  try {
    const city = cityName.toLowerCase();

    const { lat, lon } = coordinates[city];

    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
    );
    let data = await res.json();
    display(city, data.current_weather);
  } catch (err) {
    console.log(err);
  }
}

function display(city, info) {
  weatherBox.innerHTML = "";
  weatherBox.innerHTML += `
  <p class="text-xl max-sm:text-[18px] font-semibold pb-8">${city}, Uzbekistan</p>
  <p class="text-4xl max-sm:text-3xl font-semibold">${info.temperature}°C</p>
  `;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const value = srchInp.value.trim();
  srchInp.value = "";
  getWeather(value);
});
