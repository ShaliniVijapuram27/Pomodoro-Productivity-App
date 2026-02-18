let timer;
let minutes = 25;
let seconds = 0;
let running = false;

let sessions = 0;
let totalFocus = 0;

function updateDisplay() {
    let m = minutes.toString().padStart(2, "0");
    let s = seconds.toString().padStart(2, "0");
    document.getElementById("timer").innerText = `${m}:${s}`;
}

function startTimer() {
    if (running) return;
    running = true;

    timer = setInterval(() => {
        if (seconds === 0) {
            if (minutes === 0) {
                clearInterval(timer);
                running = false;

                sessions++;
                totalFocus += 25;

                document.getElementById("sessions").innerText = sessions;
                document.getElementById("focusTime").innerText = totalFocus;

                alert("Session Completed!");
                return;
            }
            minutes--;
            seconds = 59;
        } else {
            seconds--;
        }

        updateDisplay();
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    running = false;
}

function resetTimer() {
    clearInterval(timer);
    running = false;
    minutes = 25;
    seconds = 0;
    updateDisplay();
}

function setMode(min) {
    clearInterval(timer);
    running = false;
    minutes = min;
    seconds = 0;
    updateDisplay();
}

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();
    if (!taskText) return;

    let li = document.createElement("li");
    li.innerText = taskText;

    li.onclick = () => {
        li.classList.toggle("completed");
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

updateDisplay();
