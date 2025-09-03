let startTime = 0;
let interval = null;
let running = false;
let elapsed = 0;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

// Sound elements
const startSound = document.getElementById("startSound");
const pauseSound = document.getElementById("pauseSound");
const resetSound = document.getElementById("resetSound");
const lapSound = document.getElementById("lapSound");

function formatTime(ms) {
  const minutes = String(Math.floor(ms / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
  const milliseconds = String(ms % 1000).padStart(3, "0");
  return `${minutes}:${seconds}.${milliseconds}`;
}

function updateTime() {
  const now = Date.now();
  const diff = now - startTime + elapsed;
  display.textContent = formatTime(diff);
}

startPauseBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now();
    interval = setInterval(updateTime, 10);
    startPauseBtn.textContent = "Pause";
    startPauseBtn.style.backgroundColor = "#ffc107";
    startSound.play();
    running = true;
  } else {
    clearInterval(interval);
    elapsed += Date.now() - startTime;
    startPauseBtn.textContent = "Start";
    startPauseBtn.style.backgroundColor = "#28a745";
    pauseSound.play();
    running = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  display.textContent = "00:00:00.000";
  startPauseBtn.textContent = "Start";
  startPauseBtn.style.backgroundColor = "#28a745";
  running = false;
  elapsed = 0;
  laps.innerHTML = "";
  resetSound.play();
});

lapBtn.addEventListener("click", () => {
  if (running) {
    const li = document.createElement("li");
    li.textContent = `Lap ${laps.children.length + 1}: ${display.textContent}`;
    laps.prepend(li);
    lapSound.play();
  }
});