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
