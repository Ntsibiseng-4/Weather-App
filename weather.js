function formatDateTime() {
  let now = new Date();
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let day = days[now.getDay()];

  let hours = now.getHours();
  let minutes = now.getMinutes();

  if (hours < 10) hours = `0${hours}`;
  if (minutes < 10) minutes = `0${minutes}`;

  return `${day} ${hours}:${minutes}`;
}

function updateDateTime() {
  let details = document.querySelector(".parag");
  let existingText = details.innerHTML.includes("<br") ? details.innerHTML.split("<br")[1] : "";
  details.innerHTML = `${formatDateTime()}, moderate rain <br />${existingText}`;
}
updateDateTime();

function searching(event) {
  event.preventDefault();
  let inputField = document.querySelector(".space");
  let cityHeading = document.querySelector(".current-city");
  cityHeading.innerHTML = inputField.value.trim();
}
let form = document.querySelector("#input-form");
form.addEventListener("submit", searching);
