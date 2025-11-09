const today = new Date();
const currentMonth = today.getMonth();
const currentYear = today.getFullYear();
const currentDay = today.getDate();

let dispMonth = currentMonth;
let dispYear = currentYear;

const months = document.getElementById("months");
const years = document.getElementById("years");
const days = document.getElementById("days");

const monthName = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function monthSelection() {
  monthName.forEach((month, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = month;
    if (index === dispMonth) {
      option.selected = true;
    }
    months.appendChild(option);
  });
}

function yearSelection() {
  const startYear = 1900;
  const endYear = 2100;
  for (let year = startYear; year <= endYear; year++) {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    if (year === dispYear) {
      option.selected = true;
    }
    years.appendChild(option);
  }
}

function renderCalendar(month, year) {
  days.innerHTML = "";

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const lastDayOfMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDayOfMonth; i++) {
    const emptyDiv = document.createElement("div");
    emptyDiv.classList.add("empty");
    days.appendChild(emptyDiv);
  }

  for (let day = 1; day <= lastDayOfMonth; day++) {
    const dayDiv = document.createElement("div");
    dayDiv.textContent = day;

    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();

    if (dayOfWeek === 0 || dayOfWeek === 6) {
      dayDiv.classList.add("weekend");
    }

    if (day === currentDay && month === currentMonth && year === currentYear) {
      dayDiv.classList.add("current-day");
    }

    days.appendChild(dayDiv);
  }
}

function onMonthChange() {
  displayedMonth = parseInt(months.value);
  renderCalendar(dispMonth, dispYear);
}

function onYearChange() {
  displayedYear = parseInt(years.value);
  renderCalendar(dispMonth, dispYear);
}

monthSelection();
yearSelection();

months.addEventListener("change", onMonthChange);
years.addEventListener("change", onYearChange);

renderCalendar(dispMonth, dispYear);
