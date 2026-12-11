const NEXT_ROOM_URL = "https://rosohakateryna.github.io/New-Year-School-Quest/rooms/room-2/index.html";

const baseQuestLevels = [
  {
    hall: "Кабінет хімії 2026",
    title: "Таємниця бенгальського вогню",
    intro: "Лаборант підготував святкові вогники для вчительської ялинки, але переплутав етикетки на реактивах.",
    text: "Який хімічний елемент забарвлює полум'я бенгальського вогню або феєрверку в яскравий карміново-червоний колір, додаючи святу магії?",
    hint: "Цей лужноземельний метал стоїть у 5-му періоді під номером 38.",
    options: [
      { text: "Стронцій (Sr)", correct: true },
      { text: "Мідь (Cu) — дає синьо-зелений", correct: false },
      { text: "Натрій (Na) — дає яскраво-жовтий", correct: false },
      { text: "Барій (Ba) — дає яблучно-зелений", correct: false }
    ]
  },
  {
    hall: "Архів історії 2026–2027",
    title: "Календарна загадка Різдва",
    intro: "На педраді сперечаються, як так вийшло, що між двома календарями «загубилися» цілі 13 днів.",
    text: "Чому різниця між юліанським та григоріанським календарями у XX–XXI століттях становить саме 13 днів, а не 10, як у момент реформи 1582 року?",
    hint: "Згадайте правило високосних років для століть, які не діляться на 400 (1700, 1800, 1900).",
    options: [
      { text: "У григоріанському календарі роки 1700, 1800 і 1900 не були високосними (+3 дні різниці)", correct: true },
      { text: "Земля сповільнила обертання навколо Сонця на 3 доби", correct: false },
      { text: "Додали три додаткові дні на честь закінчення навчального семестру", correct: false },
      { text: "Помилка при переведенні годинників на зимовий час", correct: false }
    ]
  },
  {
    hall: "Ботанічна оранжерея",
    title: "Секрет різдвяної ялинки",
    intro: "У класі поставили живу ялинку, і вчитель біології вирішив перевірити колег на спостережливість.",
    text: "Чому хвоя ялини та сосни не опадає на зиму, на відміну від листя дуба чи клена?",
    hint: "Зверніть увагу на площу поверхні хвоїнки та її захисне покриття.",
    options: [
      { text: "Мала площа випаровування, восковий наліт і «антифриз» у клітинному соку", correct: true },
      { text: "У хвої взагалі не відбувається фотосинтез", correct: false },
      { text: "Хвоїнки — це видозмінені квітки, які цвітуть у січні", correct: false },
      { text: "Коріння ялини гріє стовбур за рахунок тертя", correct: false }
    ]
  },
  {
    hall: "Кабінет української мови",
    title: "Новорічний правопис 2027",
    intro: "Потрібно підписати святкову листівку від усього педагогічного колективу без жодної помилки.",
    text: "Оберіть рядок, де всі святкові слова та побажання написані ПРАВИЛЬНО згідно з чинним українським правописом:",
    hint: "Назви свят пишуться з великої літери лише у першому слові, а «пів» із іменниками пишеться окремо.",
    options: [
      { text: "З Новим роком, зі святом Різдва Христового, пів класу на канікулах", correct: true },
      { text: "З Новим Роком, зі святом Різдва христового, півкласу на канікулах", correct: false },
      { text: "З новим роком, зі Святом Різдва Христового, пів-класу на канікулах", correct: false },
      { text: "З Новим Роком, зі Святом різдва Христового, пів класу на канікулах", correct: false }
    ]
  },
  {
    hall: "Обсерваторія 2027",
    title: "Різдвяна зірка на небі",
    intro: "У морозний вечір напередодні 2027 року над школою спалахнула найяскравіша зоря нічного неба.",
    text: "Яка зоря є найяскравішою на нічному небі Землі (після Сонця) і чудово видна взимку у сузір'ї Великого Пса?",
    hint: "Її назва з давньогрецької перекладається як «блискуча» або «палюча».",
    options: [
      { text: "Сіріус", correct: true },
      { text: "Полярна зоря", correct: false },
      { text: "Бетельгейзе", correct: false },
      { text: "Вега", correct: false }
    ]
  },
  {
    hall: "Фінальна педрада 2027",
    title: "Головне рівняння вчителя",
    intro: "Залишився останній замок на дверях до наступної кімнати квесту!",
    text: "У вчительській є 26 зошитів за 2026 рік і 27 нових планів на 2027 рік. Якщо кожен учитель візьме по чашці гарячого какао, скільки терпіння знадобиться у новому році?",
    hint: "Оберіть найбільш педагогічно вірну відповідь!",
    options: [
      { text: "Безмежний запас (∞) + гарний настрій та вдячні учні!", correct: true },
      { text: "Рівно 53 одиниці за шкалою Рихтера", correct: false },
      { text: "Нуль, бо всі вже пішли на зимові канікули", correct: false },
      { text: "Залежить від кількості батьківських зборів", correct: false }
    ]
  }
];

const MAX_ATTEMPTS = 5;
const INITIAL_TIME = 10 * 60; // 10 хвилин
const LETTERS = ["А", "Б", "В", "Г"];

let questLevels = [];
let currentLevelIndex = 0;
let mistakes = 0;
let timeLeft = INITIAL_TIME;
let timerInterval = null;
let hintUsed = false;
let isLocked = false;
let lastCorrectIndex = -1;

// Надійне перемішування масиву через crypto.getRandomValues (без перекосів Math.random)
function shuffleArray(array) {
  const copy = [...array];
  const randomBuffer = new Uint32Array(copy.length);
  window.crypto.getRandomValues(randomBuffer);

  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomBuffer[i] % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Перемішуємо варіанти так, щоб правильний не випадав на одну й ту саму позицію поспіль
function shuffleOptionsAvoidingSameSlot(options) {
  let shuffled = shuffleArray(options);
  let guard = 0;

  while (
    shuffled.findIndex((o) => o.correct) === lastCorrectIndex &&
    guard < 10
  ) {
    shuffled = shuffleArray(options);
    guard++;
  }

  lastCorrectIndex = shuffled.findIndex((o) => o.correct);
  return shuffled;
}

function prepareRandomizedQuest() {
  lastCorrectIndex = -1;
  questLevels = shuffleArray(baseQuestLevels).map((level) => ({
    ...level,
    options: shuffleOptionsAvoidingSameSlot(level.options)
  }));
}

function showToast(message) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastEl._hideTimeout);
  toastEl._hideTimeout = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3000);
}

function updateAttemptsUI() {
  const attemptsEl = document.getElementById("attempts-display");
  if (!attemptsEl) return;
  const remaining = Math.max(0, MAX_ATTEMPTS - mistakes);
  const hearts = "❤️".repeat(remaining) + "🖤".repeat(mistakes);
  attemptsEl.textContent = `${hearts} (${remaining}/${MAX_ATTEMPTS})`;
}

function updateProgressUI() {
  const progressBar = document.getElementById("progress-bar");
  if (!progressBar) return;
  progressBar.innerHTML = "";
  questLevels.forEach((_, idx) => {
    const seg = document.createElement("div");
    seg.className = "progress-segment";
    if (idx < currentLevelIndex) seg.classList.add("completed");
    if (idx === currentLevelIndex) seg.classList.add("active");
    progressBar.appendChild(seg);
  });
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function startTimer() {
  clearInterval(timerInterval);
  const timerEl = document.getElementById("timer-display");
  if (timerEl) timerEl.textContent = formatTime(timeLeft);

  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      timeLeft = 0;
      if (timerEl) timerEl.textContent = "00:00";
      clearInterval(timerInterval);
      showToast("⏰ Час до Різдва вийшов! Квест починається спочатку!");
      setTimeout(() => restartQuest(), 1500);
      return;
    }
    if (timerEl) timerEl.textContent = formatTime(timeLeft);
  }, 1000);
}

function renderLevel() {
  isLocked = false;
  hintUsed = false;

  const level = questLevels[currentLevelIndex];
  const currentOptions = shuffleOptionsAvoidingSameSlot(level.options);

  const hallEl = document.getElementById("hall-name");
  const stepEl = document.getElementById("step-label");
  const titleEl = document.getElementById("question-title");
  const introEl = document.getElementById("question-intro");
  const textEl = document.getElementById("question-text");
  const hintBox = document.getElementById("hint-box");
  const hintBtn = document.getElementById("hint-btn");
  const optionsContainer = document.getElementById("options-container");

  if (hallEl) hallEl.textContent = level.hall;
  if (stepEl) stepEl.textContent = `СТАНЦІЯ ${currentLevelIndex + 1} З ${questLevels.length}`;
  if (titleEl) titleEl.textContent = level.title;
  if (introEl) introEl.textContent = level.intro;
  if (textEl) textEl.textContent = level.text;

  if (hintBox) {
    hintBox.style.display = "none";
    hintBox.textContent = "";
  }
  if (hintBtn) {
    hintBtn.disabled = false;
  }

  updateProgressUI();
  updateAttemptsUI();

  if (optionsContainer) {
    optionsContainer.innerHTML = "";
    currentOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML = `
        <span class="option-letter">${LETTERS[idx]}</span>
        <span class="option-text">${opt.text}</span>
      `;
      btn.addEventListener("click", () => handleAnswer(btn, opt.correct));
      optionsContainer.appendChild(btn);
    });
  }
}

function handleAnswer(selectedBtn, isCorrect) {
  if (isLocked) return;
  isLocked = true;

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    showToast("✨ Чудово! Вірна відповідь!");

    setTimeout(() => {
      currentLevelIndex++;
      if (currentLevelIndex < questLevels.length) {
        renderLevel();
      } else {
        finishQuest();
      }
    }, 900);
  } else {
    selectedBtn.classList.add("wrong");
    mistakes++;
    updateAttemptsUI();

    if (mistakes >= MAX_ATTEMPTS) {
      showToast("❌ Ви витратили всі 5 спроб! Квест починається спочатку...");
      setTimeout(() => {
        restartQuest();
      }, 1500);
    } else {
      const left = MAX_ATTEMPTS - mistakes;
      showToast(`⚠️ Помилка! Залишилось спроб: ${left}`);
      setTimeout(() => {
        selectedBtn.classList.remove("wrong");
        isLocked = false;
      }, 750);
    }
  }
}

function useHint() {
  if (hintUsed || isLocked) return;
  const level = questLevels[currentLevelIndex];
  const hintBox = document.getElementById("hint-box");
  const hintBtn = document.getElementById("hint-btn");

  hintUsed = true;
  timeLeft = Math.max(0, timeLeft - 30);

  const timerEl = document.getElementById("timer-display");
  if (timerEl) timerEl.textContent = formatTime(timeLeft);

  if (hintBox) {
    hintBox.textContent = `💡 Підказка: ${level.hint}`;
    hintBox.style.display = "block";
  }
  if (hintBtn) hintBtn.disabled = true;
  showToast("🎁 Підказку відкрито (-30 сек)");
}

function finishQuest() {
  clearInterval(timerInterval);
  const quizScreen = document.getElementById("quiz-screen");
  const victoryScreen = document.getElementById("victory-screen");
  const finalTimeEl = document.getElementById("final-time");
  const nextRoomBtn = document.getElementById("next-room-btn");

  if (quizScreen) quizScreen.style.display = "none";
  if (victoryScreen) victoryScreen.style.display = "block";
  if (finalTimeEl) finalTimeEl.textContent = formatTime(timeLeft);

  if (nextRoomBtn) {
    nextRoomBtn.setAttribute("href", NEXT_ROOM_URL);
    nextRoomBtn.onclick = (e) => {
      e.preventDefault();
      window.location.href = NEXT_ROOM_URL;
    };
  }
}

function restartQuest() {
  currentLevelIndex = 0;
  mistakes = 0;
  timeLeft = INITIAL_TIME;

  const quizScreen = document.getElementById("quiz-screen");
  const victoryScreen = document.getElementById("victory-screen");
  if (victoryScreen) victoryScreen.style.display = "none";
  if (quizScreen) quizScreen.style.display = "block";

  prepareRandomizedQuest();
  renderLevel();
  startTimer();
}

document.addEventListener("DOMContentLoaded", () => {
  const hintBtn = document.getElementById("hint-btn");
  const restartBtn = document.getElementById("restart-btn");
  const nextRoomBtn = document.getElementById("next-room-btn");

  if (nextRoomBtn) {
    nextRoomBtn.setAttribute("href", NEXT_ROOM_URL);
  }
  if (hintBtn) hintBtn.addEventListener("click", useHint);
  if (restartBtn) restartBtn.addEventListener("click", restartQuest);

  restartQuest();
});
