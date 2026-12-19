const correctCode = "134";
const nextRoomUrl = "../room-7/index.html";

const codeInput = document.getElementById("code");
const message = document.getElementById("message");
const nextRoom = document.getElementById("nextRoom");
const checkButton = document.getElementById("checkButton");

function checkCode() {
    const userCode = codeInput.value.trim();

    if (userCode === correctCode) {
        message.textContent = "✓ Правильна відповідь! Двері відчинено!";
        message.style.color = "#00ff99";

        codeInput.disabled = true;
        checkButton.disabled = true;

        // Запасна кнопка, якщо автоперехід не спрацює
        nextRoom.hidden = false;

        // Автоматичний перехід у наступну кімнату
        setTimeout(function () {
            window.location.href = nextRoomUrl;
        }, 1200);

    } else {
        message.textContent = "✕ Неправильний код! Спробуйте ще раз.";
        message.style.color = "#ff4d6d";

        nextRoom.hidden = true;
        codeInput.value = "";
        codeInput.focus();
    }
}

// Тільки цифри в полі вводу, повідомлення стирається при новому вводі
codeInput.addEventListener("input", function () {
    codeInput.value = codeInput.value.replace(/\D/g, "");
    message.textContent = "";
});

// Перевірка кнопкою
checkButton.addEventListener("click", checkCode);

// Перевірка клавішею Enter
codeInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkCode();
    }
});
