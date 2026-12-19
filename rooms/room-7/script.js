
const input = document.getElementById("code");
const message = document.getElementById("message");
const nextRoom = document.getElementById("nextRoom");
const button = document.getElementById("checkBtn");

// Правильні відповіді:
// 48 : 2 + 6 = 30
// 45 - 15 = 30
// 5 * 8 - 6 = 34

const correctCode = "3034";

function checkCode() {

    const answer = input.value.trim();

    if (answer === correctCode) {

        message.style.color = "#45e99a";

        message.textContent =
            "✓ ACCESS GRANTED! Ви розгадали всі загадки! Двері відчинено!";

        nextRoom.style.display = "inline-block";

        button.disabled = true;
        input.disabled = true;

        document.querySelector(".terminal-status").textContent = "UNLOCKED";
        document.querySelector(".terminal-content h2").innerHTML =
            "ACCESS <span style='color:#45e99a'>GRANTED</span>";

    } else {

        message.style.color = "#ff6262";

        message.textContent =
            "✕ Неправильний код! Перевірте розрахунки та спробуйте ще раз.";

        input.value = "";

        nextRoom.style.display = "none";
    }
}

// Перевірка клавіші Enter
input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkCode();
    }

});

// Падаючий сніг
const snow = document.getElementById("snow");

for (let i = 0; i < 55; i++) {

    const flake = document.createElement("div");

    flake.className = "snowflake";
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (8 + Math.random() * 13) + "px";
    flake.style.animationDuration = (5 + Math.random() * 10) + "s";
    flake.style.animationDelay = Math.random() * 8 + "s";

    snow.appendChild(flake);
}
