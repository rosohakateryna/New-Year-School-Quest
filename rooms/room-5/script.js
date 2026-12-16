
const intro = document.getElementById("intro");
const game = document.getElementById("game");
const ending = document.getElementById("ending");

const answerInput = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");

const hintBox = document.getElementById("hintBox");
const hintCount = document.getElementById("hintCount");

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

let hintsUsed = 0;
let completed = false;

const hints = [
  "Синя та зелена коробки мають стояти поруч саме в такому порядку: синя → зелена.",

  "Якщо синя й зелена займають місця 1 і 2, золота має бути правіше за них, але не останньою."
];

// Початок квесту

document.getElementById("startBtn").addEventListener("click", () => {

  intro.classList.add("hidden");
  game.classList.remove("hidden");

  progressText.textContent = "Завдання 0 із 1";
  progressBar.style.width = "0%";

  answerInput.focus();

});

// Перевірка відповіді

function checkAnswer() {

  if (completed) return;

  const answer = answerInput.value.trim();

  if (answer === "") {

    feedback.textContent = "Спочатку введіть відповідь.";
    feedback.className = "feedback bad";

    return;
  }

  if (answer === "3") {

    completed = true;

    feedback.textContent =
      "Правильно! Ви знайшли золоту коробку та отримали ключ!";

    feedback.className = "feedback good";

    const button = document.getElementById("checkBtn");

    button.disabled = true;
    button.textContent = "Правильно ✓";

    progressText.textContent = "Завдання 1 із 1 — виконано";
    progressBar.style.width = "100%";

    setTimeout(() => {

      game.classList.add("hidden");
      ending.classList.remove("hidden");

    }, 1800);

  } else {

    feedback.textContent =
      "Неправильно! Уважно перевірте всі три умови.";

    feedback.className = "feedback bad";

    answerInput.select();

  }

}

document.getElementById("checkBtn")
  .addEventListener("click", checkAnswer);

answerInput.addEventListener("keydown", (event) => {

  if (event.key === "Enter") {
    checkAnswer();
  }

});

// Підказки

document.getElementById("hintBtn")
  .addEventListener("click", () => {

    if (hintsUsed >= hints.length) {

      hintBox.textContent =
        "Усі підказки використано. Спробуйте розв'язати загадку самостійно!";

      hintBox.classList.remove("hidden");

      return;
    }

    hintBox.textContent =
      `Підказка ${hintsUsed + 1}: ${hints[hintsUsed]}`;

    hintBox.classList.remove("hidden");

    hintsUsed++;

    hintCount.textContent =
      `Підказки: ${hintsUsed}/2`;

  });

// Перехід до кімнати 6

document.getElementById("nextRoomBtn")
  .addEventListener("click", () => {

    window.location.href = "../room-6/";

  });

// Повторне проходження кімнати 5

document.getElementById("restartBtn")
  .addEventListener("click", () => {

    hintsUsed = 0;
    completed = false;

    answerInput.value = "";

    feedback.textContent = "";
    feedback.className = "feedback";

    hintBox.textContent = "";
    hintBox.classList.add("hidden");

    hintCount.textContent = "Підказки: 0/2";

    progressText.textContent = "Завдання 0 із 1";
    progressBar.style.width = "0%";

    document.getElementById("checkBtn").disabled = false;
    document.getElementById("checkBtn").textContent = "Перевірити";

    ending.classList.add("hidden");
    intro.classList.remove("hidden");

  });
