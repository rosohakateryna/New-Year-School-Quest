// Два легких і веселих новорічних запитання для розігріву
const baseQuestLevels = [
  {
    hall: "Святкова пошта 2027",
    title: "Головний інгредієнт листівки",
    intro: "Ми підписуємо велику новорічну листівку для всього колективу й додаємо туди трохи магії зимових свят.",
    text: "Який секретний «аромат» миттєво вмикає новорічний настрій у будь-якій вчительській навіть після семи уроків?",
    hint: "Ці помаранчеві цитрусові зазвичай з'являються на кожному святковому столі взимку!",
    options: [
      { text: "Запах мандаринок, хвої та какао", correct: true },
      { text: "Аромат свіжої контрольної роботи з алгебри", correct: false },
      { text: "Запах крейди та червоної ручки", correct: false },
      { text: "Аромат річного звіту в таблицях", correct: false }
    ]
  },
  {
    hall: "Педрада гарного настрою",
    title: "Формула вчительського терпіння",
    intro: "Час перевірити головну педагогічну формулу напередодні заслужених зимових канікул!",
    text: "У вчительській лежать 26 зошитів за 2026 рік і 27 нових ідей на 2027 рік. Скільки терпіння та гумору знадобиться вчителю в новому році?",
    hint: "Оберіть найбільш життєствердний і педагогічно правильний варіант!",
    options: [
      { text: "Безмежний запас (∞) + канікули, кава та вдячні учні!", correct: true },
      { text: "Рівно 53 грами новорічного серпантину", correct: false },
      { text: "Нуль, бо всі вже поїхали кататися на санчатах", correct: false },
      { text: "Видається лише за довідкою від Діда Мороза", correct: false }
    ]
  }
];

const INITIAL_TIME = 10 * 60;
const LETTERS = ["А", "Б", "В", "Г"];
const NEXT_ROOM_URL = "../room-2/";

let questLevels = [];
let currentLevelIndex = 0;
let mistakes = 0;
let timeLeft = INITIAL_TIME;
let timerInterval = null;
let hintUsed = false;
let isLocked = false;
let soundEnabled = true;
let synth = null;
const WRONG_POPUP_MESSAGES = [
  "Не вгадали! А на педраді ж усе було так легко… Спробуйте ще раз 😄",
  "Упс, повз! Здається, хтось вже подумки на канікулах 🎿",
  "Не зовсім так! Викликайте «допомогу залу» або колегу з сусіднього кабінету 😉",
  "Хмм, відповідь цікава, але не та! Дайте цьому питанню ще один шанс ✨",
  "Мимо! Зате настрій новорічний — спробуйте інший варіант 🎄"
];
let wrongPopupTimer = null;

function showWrongPopup() {
  const popup = document.getElementById("wrong-popup");
  if (!popup) return;
  const msg = WRONG_POPUP_MESSAGES[Math.floor(Math.random() * WRONG_POPUP_MESSAGES.length)];
  popup.textContent = msg;
  popup.classList.add("visible");
  clearTimeout(wrongPopupTimer);
  wrongPopupTimer = setTimeout(() => {
    popup.classList.remove("visible");
  }, 2200);
}

function setScreenVisibility(elementId, visible) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.classList.toggle("is-hidden", !visible);
}

// Синтез звукових ефектів через Tone.js
function playSound(type) {
  if (!soundEnabled || typeof Tone === "undefined") return;
  try {
    if (Tone.context.state !== "running") {
      Tone.start();
    }
    if (!synth) {
      synth = new Tone.Synth().toDestination();
    }
    if (type === "correct") {
      synth.triggerAttackRelease("C5", "16n");
      setTimeout(() => synth.triggerAttackRelease("E5", "16n"), 90);
      setTimeout(() => synth.triggerAttackRelease("G5", "8n"), 180);
    } else if (type === "wrong") {
      synth.triggerAttackRelease("A2", "8n");
    } else if (type === "win") {
      synth.triggerAttackRelease("C5", "8n");
      setTimeout(() => synth.triggerAttackRelease("G5", "8n"), 150);
      setTimeout(() => synth.triggerAttackRelease("C6", "4n"), 300);
    }
  } catch (e) {}
}

// Перемикання звуку
function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById("sound-toggle");
  if (btn) btn.textContent = soundEnabled ? "🔔 Звук: Увімк." : "🔕 Звук: Вимк.";
}

// Перемішування масиву (алгоритм Фішера — Єйтса)
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Підготовка випадкового порядку питань і варіантів
function prepareRandomizedQuest() {
  questLevels = shuffleArray(baseQuestLevels).map((level) => ({
    ...level,
    options: shuffleArray(level.options)
  }));
}

// Оновлення повідомлення у нижній депеші
function updateTelegram(message, isError = false) {
  const el = document.getElementById("console-output");
  if (!el) return;
  el.textContent = message;
  el.classList.toggle("error", Boolean(isError));
}

// Оновлення лічильника помилок
function updateAttemptsUI() {
  const el = document.getElementById("ui-charge");
  if (!el) return;
  el.textContent = `${mistakes}`;
}

// Оновлення індикаторів прогресу
function updateProgressUI() {
  const dots = document.querySelectorAll("#progress-track .step-dot");
  dots.forEach((dot, idx) => {
    dot.classList.remove("active", "done");
    if (idx < currentLevelIndex) dot.classList.add("done");
    if (idx === currentLevelIndex) dot.classList.add("active");
  });
}

// Форматування часу у вигляді MM:SS
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Запуск зворотного відліку таймера
function startTimer() {
  clearInterval(timerInterval);
  const timerEl = document.getElementById("ui-timer");
  if (timerEl) timerEl.textContent = formatTime(timeLeft);

  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      timeLeft = 0;
      if (timerEl) timerEl.textContent = "00:00";
      clearInterval(timerInterval);
      updateTelegram("⏰ Час до Різдва вийшов!", true);
      return;
    }
    if (timerEl) timerEl.textContent = formatTime(timeLeft);
  }, 1000);
}

// Відображення поточної станції
function renderLevel() {
  isLocked = false;
  hintUsed = false;

  const level = questLevels[currentLevelIndex];
  document.getElementById("ui-location").textContent = level.hall;
  document.getElementById("q-step-label").textContent = `СТАНЦІЯ ${currentLevelIndex + 1} З ${questLevels.length}`;
  document.getElementById("q-title").textContent = level.title;
  document.getElementById("q-story").textContent = level.intro;
  document.getElementById("q-condition").textContent = level.text;
  document.getElementById("q-question").textContent = "Оберіть святковий варіант відповіді:";

  const hintBox = document.getElementById("hint-box");
  const hintBtn = document.getElementById("hint-btn");
  hintBox.classList.remove("visible");
  hintBox.textContent = "";
  hintBtn.disabled = false;

  updateProgressUI();
  updateAttemptsUI();

  const container = document.getElementById("options-container");
  container.innerHTML = "";
  level.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `
      <span class="option-badge">${LETTERS[idx]}</span>
      <span>${opt.text}</span>
    `;
    btn.onclick = () => handleAnswer(btn, opt.correct);
    container.appendChild(btn);
  });
}

// Обробка вибору відповіді
function handleAnswer(selectedBtn, isCorrect) {
  if (isLocked) return;
  isLocked = true;

  if (isCorrect) {
    playSound("correct");
    selectedBtn.classList.add("correct");
    updateTelegram("✨ Чудово! Вірна відповідь! Прямуємо далі...");

    setTimeout(() => {
      currentLevelIndex++;
      if (currentLevelIndex < questLevels.length) {
        renderLevel();
      } else {
        finishQuest();
      }
    }, 900);
  } else {
    playSound("wrong");
    selectedBtn.classList.add("wrong");
    const card = document.getElementById("terminal");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");

    mistakes++;
    updateAttemptsUI();
    updateTelegram("⚠️ Майже! Оберіть інший святковий варіант.", true);

    setTimeout(() => {
      selectedBtn.classList.remove("wrong");
      isLocked = false;
    }, 750);
  }
}

// Використання підказки (-30 сек)
function useHint() {
  if (hintUsed || isLocked) return;
  const level = questLevels[currentLevelIndex];
  const hintBox = document.getElementById("hint-box");
  const hintBtn = document.getElementById("hint-btn");

  hintUsed = true;
  timeLeft = Math.max(0, timeLeft - 30);
  document.getElementById("ui-timer").textContent = formatTime(timeLeft);

  hintBox.textContent = `💡 Підказка Святого Миколая: ${level.hint}`;
  hintBox.classList.add("visible");
  hintBtn.disabled = true;
  updateTelegram("🎁 Підказку відкрито (-30 секунд від таймера).");
}

// Завершення квесту та показ сертифіката
function finishQuest() {
  clearInterval(timerInterval);
  window.location.href = NEXT_ROOM_URL;
  return;

  document.querySelectorAll("#progress-track .step-dot").forEach((d) => {
    d.classList.remove("active");
    d.classList.add("done");
  });

  document.getElementById("ui-location").textContent = "Станція «2027 Рік»";
  setScreenVisibility("game-screen", false);
  setScreenVisibility("end-screen", true);
  document.getElementById("res-charge").textContent = `${mistakes}`;
  document.getElementById("res-time").textContent = formatTime(timeLeft);

  const nextRoomBtn = document.getElementById("next-room-btn");
  if (nextRoomBtn) {
    nextRoomBtn.href = NEXT_ROOM_URL;
  }
  updateTelegram("🥂 Вітаємо! Доступ до другої кімнати квесту відкрито!");
}

// Старт гри
function startGame() {
  if (typeof Tone !== "undefined" && Tone.context.state !== "running") {
    Tone.start();
  }
  currentLevelIndex = 0;
  mistakes = 0;
  timeLeft = INITIAL_TIME;

  setScreenVisibility("start-screen", false);
  setScreenVisibility("end-screen", false);
  setScreenVisibility("game-screen", true);

  prepareRandomizedQuest();
  renderLevel();
  startTimer();
  updateTelegram("🚂 Зимовий експрес вирушив! Оберіть правильну відповідь.");
}

// Ініціалізація фонового снігопаду на canvas
(function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 1,
    d: Math.random() * 0.8 + 0.3,
    gold: Math.random() > 0.65
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    flakes.forEach((f) => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.gold ? "rgba(245, 208, 118, 0.55)" : "rgba(255, 255, 255, 0.35)";
      ctx.fill();
      f.y += f.d;
      f.x += Math.sin(f.y * 0.01) * 0.4;
      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
})();
