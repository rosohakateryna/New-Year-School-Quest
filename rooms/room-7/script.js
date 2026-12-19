
const correctCode = "134";

const codeInput = document.getElementById("code");
const message = document.getElementById("message");
const nextRoom = document.getElementById("nextRoom");
const checkButton = document.getElementById("checkButton");

function checkCode() {
    const userCode = codeInput.value.trim();

    if (userCode === correctCode) {
        message.textContent = "✓ Правильна відповідь! Двері відчинено!";
        message.style.color = "#00ff99";

        nextRoom.hidden = false;

        codeInput.disabled = true;
        checkButton.disabled = true;

    } else {
        message.textContent = "✕ Неправильний код! Спробуйте ще раз.";
        message.style.color = "#ff4d6d";

        nextRoom.hidden = true;
        codeInput.value = "";
        codeInput.focus();
    }
}

// Перевірка коду клавішею Enter
codeInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkCode();
    }
});
