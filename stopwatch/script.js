let timer;
let countdownTimer;
let isRunning = false;
let isCountdown = false;
let time = 0;
let countdownTime = 0;
let laps = [];

const timeDisplay = document.getElementById("timeDisplay");
const startStopButton = document.getElementById("startStop");
const lapList = document.getElementById("lapList");
const countdownInput = document.getElementById("countdownInput");
const setCountdownButton = document.getElementById("setCountdown");
const clearLapsButton = document.getElementById("clearLaps");
const darkModeToggle = document.getElementById("darkMode");

function formatTime(ms) {
  const date = new Date(ms);
  const minutes = date.getUTCMinutes().toString().padStart(2, "0");
  const seconds = date.getUTCSeconds().toString().padStart(2, "0");
  const milliseconds = Math.floor(date.getUTCMilliseconds() / 10).toString().padStart(2, "0");
  return `${minutes}:${seconds}:${milliseconds}`;
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(isCountdown ? countdownTime : time);
}

function startStop() {
  if (isRunning) {
    clearInterval(timer);
    clearInterval(countdownTimer);
    startStopButton.textContent = "Start";
  } else {
    if (isCountdown) {
      countdownTimer = setInterval(() => {
        if (countdownTime <= 0) {
          clearInterval(countdownTimer);
          alert("Time's up!");
        } else {
          countdownTime -= 10;
          updateDisplay();
        }
      }, 10);
    } else {
      timer = setInterval(() => {
        time += 10;
        updateDisplay();
      }, 10);
    }
    startStopButton.textContent = "Stop";
  }
  isRunning = !isRunning;
}

function reset() {
  clearInterval(timer);
  clearInterval(countdownTimer);
  isRunning = false;
  time = 0;
  countdownTime = 0;
  laps = [];
  updateDisplay();
  lapList.innerHTML = "";
  startStopButton.textContent = "Start";
}

function recordLap() {
  if (isRunning) {
    laps.push(formatTime(isCountdown ? countdownTime : time));
    const lapItem = document.createElement("li");
    lapItem.textContent = `Lap ${laps.length}: ${formatTime(isCountdown ? countdownTime : time)}`;
    lapList.appendChild(lapItem);
  }
}

function clearLaps() {
  laps = [];
  lapList.innerHTML = "";
}

function setCountdown() {
  const minutes = parseInt(countdownInput.value, 10);
  if (isNaN(minutes) || minutes <= 0) {
    alert("Please enter a valid minute value.");
    return;
  }
  countdownTime = minutes * 60 * 1000;
  isCountdown = true;
  updateDisplay();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode", darkModeToggle.checked);
  document.querySelector(".stopwatch-container").classList.toggle("dark-mode", darkModeToggle.checked);
  document.querySelector(".time-display").classList.toggle("dark-mode", darkModeToggle.checked);
  document.querySelectorAll("button").forEach(button => button.classList.toggle("dark-mode", darkModeToggle.checked));
}

function updateAnalogClock() {
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();
  
    const secondDeg = seconds * 6;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  
    document.getElementById("secondHand").style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
    document.getElementById("minuteHand").style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
    document.getElementById("hourHand").style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
  }
  
  setInterval(updateAnalogClock, 1000);
  updateAnalogClock(); // initial call
  
