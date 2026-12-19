const introScreen = document.getElementById("introScreen");
const cipherScreen = document.getElementById("cipherScreen");
const mechanismScreen = document.getElementById("mechanismScreen");
const endingScreen = document.getElementById("endingScreen");

const startBtn = document.getElementById("startBtn");
const checkCipherBtn = document.getElementById("checkCipherBtn");
const launchBtn = document.getElementById("launchBtn");
const nextRoomBtn = document.getElementById("nextRoomBtn");

const cipherInput = document.getElementById("cipherInput");
const cipherMessage = document.getElementById("cipherMessage");
const mechanismMessage = document.getElementById("mechanismMessage");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const taskLabel = document.getElementById("taskLabel");

const gear = document.getElementById("gear");
const mechanismStatus = document.getElementById("mechanismStatus");

let mechanismStarted = false;

// Сніг
function createSnow() {
    const snow = document.getElementById("snow");

    for (let i = 0; i < 35; i++) {
        const flake = document.createElement("div");

        flake.className = "snowflake";
        flake.textContent = "❄";

        flake.style.left = Math.random() * 100 + "%";
        flake.style.fontSize = (Math.random() * 10 + 8) + "px";
        flake.style.opacity = Math.random() * 0.6 + 0.2;
        flake.style.animationDuration = (Math.random() * 8 + 7) + "s";
        flake.style.animationDelay = Math.random() * 8 + "s";

        snow.appendChild(flake);
    }
}

createSnow();

// Оновлення прогресу
function updateProgress(percent, label) {
    progressBar.style.width = percent + "%";
    progressText.textContent = percent + "%";
    taskLabel.textContent = label;
}

// Перехід між екранами
function showScreen(screen) {
    introScreen.classList.add("hidden");
    cipherScreen.classList.add("hidden");
    mechanismScreen.classList.add("hidden");
    endingScreen.classList.add("hidden");

    screen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Початок пригоди
startBtn.addEventListener("click", () => {
    updateProgress(0, "Завдання 1/2");
    showScreen(cipherScreen);
    cipherInput.focus();
});

// Перевірка шифру
function checkCipher() {
    const answer = cipherInput.value
        .trim()
        .toUpperCase()
        .replace(/\s+/g, "");

    if (answer === "ДЗВІН") {
        cipherMessage.textContent = "✓ Правильно! Шифр розгадано!";
        cipherMessage.style.color = "#8ee0a3";

        checkCipherBtn.disabled = true;
        checkCipherBtn.style.opacity = "0.6";

        updateProgress(50, "Завдання 2/2");

        setTimeout(() => {
            showScreen(mechanismScreen);
        }, 1000);

    } else {
        cipherMessage.textContent = "Неправильно. Спробуйте ще раз!";
        cipherMessage.style.color = "#ff9999";
    }
}

checkCipherBtn.addEventListener("click", checkCipher);

// Перевірка відповіді клавішею Enter
cipherInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkCipher();
    }
});

// Запуск різдвяного механізму
launchBtn.addEventListener("click", () => {
    if (mechanismStarted) return;

    mechanismStarted = true;
    launchBtn.disabled = true;
    launchBtn.style.opacity = "0.6";

    gear.classList.add("running");

    mechanismStatus.textContent = "Механізм запускається...";
    mechanismMessage.textContent = "Різдвяна магія повертається!";
    mechanismMessage.style.color = "#e8d18a";

    setTimeout(() => {
        gear.classList.remove("running");

        mechanismStatus.textContent = "Механізм успішно запущено!";
        mechanismMessage.textContent = "✓ Різдвяний дзвін знову звучить!";
        mechanismMessage.style.color = "#8ee0a3";

        updateProgress(100, "Завдання 2/2");

        setTimeout(() => {
            showScreen(endingScreen);
        }, 1300);

    }, 2500);
});

// Перехід до кімнати №6
nextRoomBtn.addEventListener("click", () => {
    window.location.href = "../room-6/";
});
