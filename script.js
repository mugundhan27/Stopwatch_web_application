let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;
let lapCount = 0;

function updateDisplay() {
    document.getElementById("display").innerText =
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0');
}

function start() {
    if (timer !== null) return;

    timer = setInterval(() => {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();
    }, 1000);
}

function pause() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    pause();
    seconds = minutes = hours = 0;
    lapCount = 0;
    updateDisplay();
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (timer === null) return;

    lapCount++;
    const lapTime = document.createElement("li");
    lapTime.innerText = `Lap ${lapCount}: ${document.getElementById("display").innerText}`;
    document.getElementById("laps").appendChild(lapTime);
}
