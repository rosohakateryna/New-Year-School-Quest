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
const INITIAL_TIME = 10 * 60;
const LETTERS = ["А", "Б", "В", "Г"];
const NEXT_ROOM_URL = "https://rosohakateryna.github.io/New-Year-School-Quest/rooms/room-2/index.html";

let questLevels = [];
let currentLevelIndex = 0;
let mistakes = 0;
let timeLeft = INITIAL_TIME;
let timerInterval = null;
let hintUsed = false;
let isLocked = false;
let soundEnabled = true;

function playSound(type) {
  if (!soundEnabled || typeof Tone === "undefined") return;
  try {
    if (Tone.context.state !== "running") Tone.start();
    const synth = new Tone.Synth().toDestination();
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

function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById("sound-toggle");
  if (btn) btn.textContent = soundEnabled ? "🔔 Звук: Увімк." : "🔕 Звук: Вимк.";
}

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareRandomizedQuest() {
  questLevels = shuffleArray(baseQuestLevels).map((level) => ({
    ...level,
    options: shuffleArray(level.options)
  }));
}

function updateTelegram(message, isError = false) {
  const el = document.getElementById("console-output");
  if (!el) return;
  el.textContent = message;
  if (isError) {
    el.classList.add("error");
  } else {
    el.classList.remove("error");
  }
}

function updateAttemptsUI() {
  const el = document.getElementById("ui-charge");
  if (!el) return;
  const remaining = Math.max(0, MAX_ATTEMPTS - mistakes);
  const hearts = "❤️".repeat(remaining) + "🖤".repeat(mistakes);
  el.textContent = `${hearts} (${remaining}/${MAX_ATTEMPTS})`;
}

function updateProgressUI() {
  const dots = document.querySelectorAll("#progress-track .step-dot");
  dots.forEach((dot, idx) => {
    dot.classList.remove("active", "done");
    if (idx < currentLevelIndex) dot.classList.add("done");
    if (idx === currentLevelIndex) dot.classList.add("active");
  });
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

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
      updateTelegram("⏰ Час до Різдва вийшов! Квест починається спочатку!", true);
      setTimeout(() => restartGame(), 1600);
      return;
    }
    if (timerEl) timerEl.textContent = formatTime(timeLeft);
  }, 1000);
}

function renderLevel() {
  isLocked = false;
  hintUsed = false;

  const level = questLevels[currentLevelIndex];
  document.getElementById("ui-location").textContent = level.hall;
  document.getElementById("q-step-label").textContent = `СТАНЦІЯ ${currentLevelIndex + 1} З ${questLevels.length}`;
  document.getElementById("q-title").textContent = level.title;
  document.getElementById("q-story").textContent = level.intro;
  document.getElementById("q-condition").textContent = level.text;
  document.getElementById("q-question").textContent = "Оберіть правильний варіант відповіді:";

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

function handleAnswer(selectedBtn, isCorrect) {
  if (isLocked) return;
  isLocked = true;

  if (isCorrect) {
    playSound("correct");
    selectedBtn.classList.add("correct");
    updateTelegram("✨ Чудово! Вірна відповідь! Прямуємо до наступної станції...");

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

    if (mistakes >= MAX_ATTEMPTS) {
      updateTelegram("❌ Ви витратили всі 5 спроб! Експрес повертається на старт...", true);
      setTimeout(() => {
        restartGame();
      }, 1600);
    } else {
      const left = MAX_ATTEMPTS - mistakes;
      updateTelegram(`⚠️ Помилка! Залишилось спроб: ${left}`, true);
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
  document.getElementById("ui-timer").textContent = formatTime(timeLeft);

  hintBox.textContent = `💡 Підказка Святого Миколая: ${level.hint}`;
  hintBox.classList.add("visible");
  hintBtn.disabled = true;
  updateTelegram("🎁 Підказку відкрито (-30 секунд від таймера).");
}

function finishQuest() {
  clearInterval(timerInterval);
  playSound("win");

  document.querySelectorAll("#progress-track .step-dot").forEach((d) => {
    d.classList.remove("active");
    d.classList.add("done");
  });

  document.getElementById("ui-location").textContent = "Станція «2027 Рік»";
  document.getElementById("game-screen").style.display = "none";
  document.getElementById("end-screen").style.display = "block";
  document.getElementById("res-charge").textContent = `${mistakes} з ${MAX_ATTEMPTS}`;
  document.getElementById("res-time").textContent = formatTime(timeLeft);

  const nextRoomBtn = document.getElementById("next-room-btn");
  if (nextRoomBtn) {
    nextRoomBtn.href = NEXT_ROOM_URL;
  }
  updateTelegram("🥂 Вітаємо! Доступ до другої кімнати квесту відкрито!");
}

function startGame() {
  if (typeof Tone !== "undefined" && Tone.context.state !== "running") {
    Tone.start();
  }
  currentLevelIndex = 0;
  mistakes = 0;
  timeLeft = INITIAL_TIME;

  document.getElementById("start-screen").style.display = "none";
  document.getElementById("end-screen").style.display = "none";
  document.getElementById("game-screen").style.display = "block";

  prepareRandomizedQuest();
  renderLevel();
  startTimer();
  updateTelegram("🚂 Зимовий експрес вирушив! Оберіть правильну відповідь.");
}

function restartGame() {
  clearInterval(timerInterval);
  currentLevelIndex = 0;
  mistakes = 0;
  timeLeft = INITIAL_TIME;

  document.getElementById("end-screen").style.display = "none";
  document.getElementById("game-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "block";
  document.getElementById("ui-location").textContent = "Вчительська 2026";
  document.getElementById("ui-timer").textContent = formatTime(INITIAL_TIME);

  document.querySelectorAll("#progress-track .step-dot").forEach((d) => {
    d.classList.remove("active", "done");
  });

  updateAttemptsUI();
  updateTelegram("Зимовий експрес готовий до відправлення. Увага: після 5 помилок маршрут починається спочатку!");
}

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
