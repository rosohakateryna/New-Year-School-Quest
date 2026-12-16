
const rooms = [
  {
    title: "Таємниця святкової зали",
    icon: "🕯️",
    diary: "«Чотири коробки стоять у ряд. Не поспішайте: важлива кожна умова».",

    content: `
      <h3>Загадка чотирьох подарунків</h3>

      <p>У святковій залі на полиці стоять чотири подарункові коробки:
      синя, червона, зелена та золота.</p>

      <div class="clue-box">
        <b>Відомо:</b>
        <ol>
          <li>Золота коробка не стоїть ані першою, ані останньою.</li>
          <li>Синя коробка стоїть безпосередньо перед зеленою.</li>
          <li>Червона коробка розташована правіше за золоту.</li>
        </ol>
      </div>

      <p><b>Запитання:</b> на якому місці стоїть золота коробка?
      Введіть лише номер.</p>
    `,

    answer: ["3"],

    hints: [
      "Синя та зелена коробки мають стояти поруч саме в такому порядку: синя → зелена.",
      "Якщо синя й зелена займають місця 1 і 2, золота має бути правіше за них, але не останньою."
    ],

    success: "Замок полиці клацнув. Усередині ви знайшли аркуш із рівняннями — шлях до кабінету математики відкрито."
  },

  {
    title: "Код кабінету математики",
    icon: "📐",
    diary: "«Ельфи рахували пакунки, але переплутали цифри».",

    content: `
      <h3>Задача ельфів</h3>

      <p>Троє ельфів підготували подарунки.
      Кількість пакунків у кожного пов'язана так:</p>

      <div class="clue-box">
        <ul>
          <li>Перший ельф підготував удвічі більше пакунків, ніж другий.</li>
          <li>Третій ельф підготував на 3 пакунки більше, ніж другий.</li>
          <li>Разом вони підготували 19 пакунків.</li>
        </ul>
      </div>

      <p>Знайдіть кількість пакунків у кожного ельфа.</p>

      <p>Код — це три цифри у порядку:
      <b>перший, другий, третій.</b></p>
    `,

    answer: ["847"],

    hints: [
      "Позначте кількість пакунків другого ельфа літерою x. Тоді перший має 2x, а третій — x + 3.",
      "Складіть рівняння: 2x + x + (x + 3) = 19. Спочатку знайдіть x, а потім запишіть три числа."
    ],

    success: "Рівняння розв'язано! У шухляді лежить записка з дивним написом."
  },

  {
    title: "Зашифроване послання",
    icon: "📜",
    diary: "«Іноді відповідь лежить перед очима, але дивиться в протилежний бік».",

    content: `
      <h3>Записка від Святого Миколая</h3>

      <p>На старій дошці крейдою написано:</p>

      <div class="clue-box"
      style="text-align:center;font-size:30px;letter-spacing:8px;color:#f0dba9;font-weight:800">
        АКНИЛЯ
      </div>

      <p>Поруч є коротка інструкція:</p>

      <p><i>«Я поспішав і записав слово навпаки.
      Почни читати з останньої літери».</i></p>

      <p><b>Запитання:</b> яке слово було зашифроване?
      Введіть його українською мовою.</p>
    `,

    answer: ["ялинка"],

    hints: [
      "Не потрібно змінювати літери або шукати шифр. Просто зміни напрямок читання.",
      "Почни з останньої літери й прочитай усе слово у зворотному напрямку."
    ],

    success: "Послання прочитано! За дошкою ви знайшли останній аркуш."
  },

  {
    title: "Останній механізм",
    icon: "⚙️",
    diary: "«Механізм не любить випадкових чисел. Знайдіть закономірність — і двері відчиняться».",

    content: `
      <h3>Послідовність часу</h3>

      <p>На панелі запуску вигравіювано ряд чисел:</p>

      <div class="clue-box"
      style="text-align:center;font-size:25px;letter-spacing:4px;color:#f0dba9;font-weight:800">
        2 · 6 · 12 · 20 · 30 · ?
      </div>

      <p>Під рядом є напис:</p>

      <p><i>«Кожне наступне число зростає не випадково.
      Порівняй різницю між сусідніми числами».</i></p>

      <p><b>Запитання:</b> яке число має стояти замість знака питання?</p>
    `,

    answer: ["42"],

    hints: [
      "Знайди різницю між кожною парою сусідніх чисел: 6 − 2, 12 − 6, 20 − 12, 30 − 20.",
      "Різниці утворюють послідовність парних чисел. Якою буде наступна різниця? Додай її до 30."
    ],

    success: "Механізм запущено! Головні двері школи повільно відчиняються."
  }
];

let currentRoom = 0;
let hintsUsed = 0;

const intro = document.getElementById("intro");
const game = document.getElementById("game");
const ending = document.getElementById("ending");

const roomTitle = document.getElementById("roomTitle");
const roomIcon = document.getElementById("roomIcon");
const roomEyebrow = document.getElementById("roomEyebrow");

const puzzleContent = document.getElementById("puzzleContent");
const diaryText = document.getElementById("diaryText");

const answerInput = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");

const hintBox = document.getElementById("hintBox");
const hintCount = document.getElementById("hintCount");

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

document.getElementById("startBtn").addEventListener("click", () => {
  intro.classList.add("hidden");
  game.classList.remove("hidden");
  renderRoom();
});

document.getElementById("checkBtn").addEventListener("click", checkAnswer);

document.getElementById("hintBtn").addEventListener("click", showHint);

document.getElementById("restartBtn").addEventListener("click", restart);

answerInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    checkAnswer();
  }
});

function renderRoom() {
  const room = rooms[currentRoom];

  hintsUsed = 0;

  roomEyebrow.textContent = `КІМНАТА ${currentRoom + 1} / 4`;

  roomTitle.textContent = room.title;
  roomIcon.textContent = room.icon;

  puzzleContent.innerHTML = room.content;
  diaryText.textContent = room.diary;

  answerInput.value = "";

  answerInput.placeholder =
    currentRoom === 2
      ? "Введіть слово..."
      : "Введіть відповідь...";

  feedback.textContent = "";
  feedback.className = "feedback";

  hintBox.textContent = "";
  hintBox.classList.add("hidden");

  hintCount.textContent = "Підказки: 0/2";

  progressText.textContent =
    `Завдання ${currentRoom} із 4`;

  progressBar.style.width =
    `${(currentRoom / rooms.length) * 100}%`;

  answerInput.focus();
}

function normalize(value) {
  return value
    .trim()
    .toLocaleLowerCase("uk-UA")
    .replace(/\s+/g, "");
}

function checkAnswer() {
  const value = normalize(answerInput.value);

  if (!value) {
    feedback.textContent = "Спочатку введіть відповідь.";
    feedback.className = "feedback bad";
    answerInput.focus();
    return;
  }

  const room = rooms[currentRoom];

  if (room.answer.includes(value)) {

    feedback.textContent =
      "Правильно! " + room.success;

    feedback.className = "feedback good";

    const checkBtn = document.getElementById("checkBtn");

    checkBtn.disabled = true;
    checkBtn.textContent = "Правильно ✓";

    setTimeout(() => {
      checkBtn.disabled = false;
      checkBtn.textContent = "Перевірити";

      currentRoom++;

      if (currentRoom >= rooms.length) {
        showEnding();
      } else {
        renderRoom();
      }

    }, 1700);

  } else {

    feedback.textContent =
      "Не зовсім. Перевірте умови й спробуйте ще раз.";

    feedback.className = "feedback bad";

    answerInput.select();
  }
}

function showHint() {
  const room = rooms[currentRoom];

  if (hintsUsed >= room.hints.length) {
    hintBox.textContent =
      "На цьому підказки закінчилися. Спробуйте розв'язати завдання самостійно.";

    hintBox.classList.remove("hidden");
    return;
  }

  hintBox.textContent =
    `Підказка ${hintsUsed + 1}: ${room.hints[hintsUsed]}`;

  hintBox.classList.remove("hidden");

  hintsUsed++;

  hintCount.textContent =
    `Підказки: ${hintsUsed}/2`;
}

function showEnding() {
  game.classList.add("hidden");
  ending.classList.remove("hidden");

  progressText.textContent =
    "Завдання 4 із 4 — виконано";

  progressBar.style.width = "100%";
}

function restart() {
  currentRoom = 0;

  ending.classList.add("hidden");
  game.classList.remove("hidden");

  renderRoom();
}
