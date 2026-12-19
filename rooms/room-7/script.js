
const input = document.getElementById("code");
const message = document.getElementById("message");
const nextRoom = document.getElementById("nextRoom");
const button = document.getElementById("checkBtn");

const correctCode = "135";

function checkCode() {

    const answer = input.value.trim();

    if (answer === correctCode) {

        message.style.color = "#45e99a";
        message.textContent =
            "✓ ACCESS GRANTED! Двері відчинено. Вітаємо!";

        nextRoom.style.display = "inline-block";

        button.disabled = true;
        input.disabled = true;

    } else {

        message.style.color = "#ff6262";
        message.textContent =
            "✕ ACCESS DENIED! Код неправильний. Спробуйте ще раз.";

        input.value = "";
        nextRoom.style.display = "none";

    }
}

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkCode();
    }
});

// Анімація снігу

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
