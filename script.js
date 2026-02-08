const apiKey = "b2d45c96ad974022bff131700260101";
const apiUrl = "https://api.weatherapi.com/v1/current.json";

const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const rain = document.getElementById("rain");
const snow = document.getElementById("snow");
const emojiSpan = document.querySelector(".emoji");

let rainInt, snowInt;

// clear old effects
function clearFX() {
  clearInterval(rainInt);
  clearInterval(snowInt);
  rain.innerHTML = "";
  snow.innerHTML = "";
}

// rain
function startRain() {
  rainInt = setInterval(() => {
    const d = document.createElement("div");
    d.className = "drop";
    d.style.left = Math.random() * window.innerWidth + "px";
    d.style.animationDuration = Math.random() * 0.5 + 0.5 + "s";
    rain.appendChild(d);
    setTimeout(() => d.remove(), 2000);
  }, 80);
}

// snow
function startSnow() {
  snowInt = setInterval(() => {
    const f = document.createElement("div");
    f.className = "snowflake";
    f.textContent = "❄️";
    f.style.left = Math.random() * window.innerWidth + "px";
    f.style.animationDuration = Math.random() * 3 + 2 + "s";
    snow.appendChild(f);
    setTimeout(() => f.remove(), 5000);
  }, 200);
}

// emoji logic
function getEmoji(cond) {
  if (cond.includes("sun")) return "☀️";
  if (cond.includes("clear")) return "🌤️";
  if (cond.includes("cloud")) return "☁️";
  if (cond.includes("rain")) return "🌧️";
  if (cond.includes("snow")) return "❄️";
  if (cond.includes("storm") || cond.includes("thunder")) return "⛈️";
  if (cond.includes("mist") || cond.includes("fog")) return "🌫️";
  return "🌍";
}

// main submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFX();

  const city = cityInput.value.trim();
  if (!city) return;

  let res = await fetch(`${apiUrl}?key=${apiKey}&q=${city}`);
  let data = await res.json();

  if (data.error) {
    alert("❌ City not found! ");
    return;
  }

  document.querySelector(".city").innerText = "📍 " + data.location.name;
  document.querySelector(".temp").innerHTML =
    Math.round(data.current.temp_c) + "°C <span class='emoji'></span>";
  document.querySelector(".desc").innerText = data.current.condition.text;
  document.querySelector(".humidity").innerText = data.current.humidity;
  document.querySelector(".wind").innerText = data.current.wind_kph;

  const cond = data.current.condition.text.toLowerCase();
  document.querySelector(".emoji").innerText = getEmoji(cond);

  const hour = new Date(data.location.localtime).getHours();
  let time;
  if (hour >= 5 && hour < 12) time = "morning";
  else if (hour >= 12 && hour < 18) time = "evening";
  else time = "night";

  document.body.className = "";

  if (cond.includes("snow")) {
    document.body.classList.add(time + "-snow");
    startSnow();
  } else if (cond.includes("rain")) {
    document.body.classList.add(time + "-rain");
    startRain();
  } else {
    document.body.classList.add(time);
  }
});

// default load
window.onload = () => {
  cityInput.value = "Chennai";
  form.dispatchEvent(new Event("submit"));
};




