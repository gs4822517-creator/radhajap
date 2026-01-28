// LocalStorage se totals lelo
let count = parseInt(localStorage.getItem("count")) || 0;
let malas = parseInt(localStorage.getItem("malas")) || 0;
let today = parseInt(localStorage.getItem("today")) || 0;

let timerRunning = false;
let timerInterval;
let seconds = 0;

// DOM elements
const countEl = document.getElementById("count");
const malasEl = document.getElementById("malas");
const totalEl = document.getElementById("total");
const todayEl = document.getElementById("today");
const timerEl = document.getElementById("timer");
const tapBtn = document.querySelector(".circle-wrapper"); // circle click
const resetBtn = document.getElementById("resetBtn");

const circle = document.getElementById("progress");
const circumference = 2 * Math.PI * 105;

// Initialize UI
countEl.innerText = count % 108; // current round
malasEl.innerText = malas;
totalEl.innerText = count;
todayEl.innerText = today;
timerEl.innerText = "00:00";

// Update circle progress
function updateCircle() {
  const progress = (count % 108) / 108;
  circle.style.strokeDashoffset = circumference - progress * circumference;
}

// Timer function
function startTimer() {
  if (!timerRunning) {
    timerRunning = true;
    timerInterval = setInterval(() => {
      seconds++;
      let hrs = Math.floor(seconds / 3600);
      let min = Math.floor((seconds % 3600) / 60);
      let sec = seconds % 60;
      timerEl.innerText =
        String(hrs).padStart(2, "0") +
        ":" +
        String(min).padStart(2, "0") +
        ":" +
        String(sec).padStart(2, "0");
    }, 1000);
  }
}

// Circle tap click
tapBtn.addEventListener("click", () => {
  startTimer();

  count++;
  today++;

  // 108 complete → malas increment
  if (count % 108 === 0) {
    malas++;
  }

  // Update UI
  countEl.innerText = count % 108;
  malasEl.innerText = malas;
  totalEl.innerText = count;
  todayEl.innerText = today;

  // Save totals only
  localStorage.setItem("count", count);
  localStorage.setItem("malas", malas);
  localStorage.setItem("today", today);

  updateCircle();
});

// Reset button → sirf **current round**
resetBtn.addEventListener("click", () => {
  count = Math.floor(count / 108) * 108; // current round start se
  seconds = 0;

  timerRunning = false;
  clearInterval(timerInterval);

  // Update UI
  countEl.innerText = count % 108;
  timerEl.innerText = "00:00";

  updateCircle();
});
