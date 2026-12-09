const number = 3;
const next = "../room-4/index.html";
const answerHash = "47dbf29fa3c12260ca66f25fa573b8fd6c261b39c773c297fc660d35bdf8b0df";

const form = document.querySelector("#lock");
const message = document.querySelector("#message");
const attemptsInfo = document.querySelector("#attempts-info");
const terminalBox = document.querySelector("#terminal-box");
let mistakes = 0;

document.querySelector("#number").textContent = "КІМНАТА №" + number;

// Переключение между 4 досье
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Проверка кода и эффект обмерзания/трещин экрана
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const answer = form.elements.answer.value.trim().toLowerCase();
  const bytes = new TextEncoder().encode(answer);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hash = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");

  if (hash === answerHash) {
    window.location.href = next;
    return;
  }

  mistakes += 1;

  // Встряска карточки при ошибке
  terminalBox.classList.remove("shake");
  void terminalBox.offsetWidth;
  terminalBox.classList.add("shake");

  // Постепенное растрескивание крижаного стекла (1 -> 2 -> 3 стадия)
  if (mistakes >= 1) {
    document.querySelector("#frost-1").classList.add("visible");
    terminalBox.classList.add("dmg-1");
  }
  if (mistakes >= 2) {
    document.querySelector("#frost-2").classList.add("visible");
    terminalBox.classList.add("dmg-2");
  }
  if (mistakes >= 3) {
    document.querySelector("#frost-3").classList.add("visible");
    terminalBox.classList.add("dmg-3");
    document.body.classList.add("screen-frozen");
  }

  message.textContent = "Код не підійшов! Скло вкривається тріщинами (спроба " + mistakes + ").";

  const left = Math.max(0, 3 - mistakes);
  if (left > 0) {
    attemptsInfo.textContent = "Спроб до підказки: " + left;
  } else {
    attemptsInfo.textContent = "Підказку розблоковано нижче";
    document.querySelector("#hint").hidden = false;
  }
});
