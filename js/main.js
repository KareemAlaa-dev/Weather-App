let apiKey = "d4bf7aba795145bd8d8155343251309";
let row = document.querySelector(".row");
let searchInput = document.getElementById("searchInput");
let submitBtn = document.getElementById("submit");
let form = document.querySelector(".find-location");
async function getWeather(city = "Cairo") {
  try {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.error) {
      row.innerHTML = `<p class="text-white text-center fw-bold  bg-danger"> City not found</p>`;
      return;
    }
    displayWeather(data);
  } catch (error) {
    console.error(error);
    row.innerHTML = `<p class="text-white text-center fw-bold  bg-danger"> Error fetching weather</p>`;
  }
}
function displayWeather(data) {
  row.innerHTML = "";
  data.forecast.forecastday.forEach((day, index) => {
    const dateObj = new Date(day.date);
    const dayName = dateObj.toLocaleDateString("en-US", { weekday: "long" });
    const dayNum = dateObj.toLocaleDateString("en-US", { day: "numeric" });
    const monthName = dateObj.toLocaleDateString("en-US", { month: "long" });
    const formattedDate = `${dayNum}${monthName}`;
    if (index === 0) {
      row.innerHTML += `
      <div class="cardd col-12 col-md-6 col-lg-4 text-white bg-dark p-0 border border-1 border-dark">
              <div class="card-head d-flex justify-content-between p-2">
                <h4>${dayName}</h4>
                <h4>${formattedDate}</h4>
              </div>
              <div class="first-card-content d-flex flex-column">
                <span class="p-2 card-city">${data.location.name}</span>
                <span class="card-degree p-2">${data.current.temp_c}°C</span>
                <img src="https:${data.current.condition.icon}" alt="degree image" class="w-25" />
                <span class="p-2 card-status">${data.current.condition.text}</span>
                <div class="d-flex p-2">
                  <div>
                    <img
                      src="images/icon-umberella@2x.png"
                      alt="umberella"
                      class="w-25"
                    />
                    <span>${day.day.daily_chance_of_rain}%</span>
                  </div>
                  <div>
                    <img
                      src="images/icon-wind@2x.png"
                      alt="umberella"
                      class="w-25"
                    />
                    <span>${data.current.wind_kph} km/h</span>
                  </div>
                  <div>
                    <img
                      src="images/icon-compass@2x.png"
                      alt="umberella"
                      class="w-25"
                    />
                    <span>${data.current.wind_dir}</span>
                  </div>
                </div>
              </div>
            </div>`;
    } else {
      row.innerHTML += `
            <div class="cardd col-12 col-md-6 col-lg-4 text-white bg-dark p-0 border border-1 border-dark ">
              <div class="card-head head-color d-flex justify-content-between p-2">
                <h4>${dayName}</h4>
                <h4>${formattedDate}</h4>
              </div>
              <div class="card-content content-color d-flex flex-column  ">
                <span class="p-2 card-city">${data.location.name}</span>
                <div class="content d-flex flex-column justify-content-center align-items-center py-5">
                  <img src="https:${day.day.condition.icon}" alt="degree image" class="w-25" />
                <div class="temp-degree d-flex flex-column justify-content-center align-items-center p-3">
                  <span class=" p-1 max-card-degree">${day.day.maxtemp_c}°C</span>
                  <span class=" min-card-degree">${day.day.mintemp_c}°C</span>
                </div>
                <span class="p-2 card-status">${day.day.condition.text}</span>
                </div>
                
              </div>
            </div>
        `;
    }
  });
  searchInput.value = "";
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = searchInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});
getWeather();
