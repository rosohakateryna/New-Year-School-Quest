// 1. Снігопад на фоні
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const snowflakes = Array.from({ length: 85 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 3 + 1,
  speedY: Math.random() * 1.1 + 0.4,
  speedX: (Math.random() - 0.5) * 0.6,
  opacity: Math.random() * 0.65 + 0.25
}));

function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  for (const f of snowflakes) {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
    ctx.fill();

    f.y += f.speedY;
    f.x += f.speedX;

    if (f.y > height) {
      f.y = -6;
      f.x = Math.random() * width;
    }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
  }
  requestAnimationFrame(drawSnow);
}
drawSnow();

// 2. Питання новорічного онлайн-тесту для Room 5
const questions = [
  {
    question: 'О котрій годині зазвичай настає новорічна північ?',
    hint: 'Класичний відлік курантів',
    options: ['О 22:00', 'О 23:00', 'О 00:00', 'О 01:00'],
    correct: 2,
    explanation: 'Рівно о 00:00 починається новий рік!'
  },
  {
    question: 'Який атрибут традиційно прикрашають гірляндами та зіркою на верхівці?',
    hint: 'Головний символ зимових свят у домі',
    options: ['Новорічну ялинку', 'Пляжний парасоль', 'Шкільний рюкзак', 'Садову лійку'],
    correct: 0,
    explanation: 'Сяюча ялинка — головна прикраса новорічної ночі.'
  },
  {
    question: 'Який аромат найчастіше асоціюється із зимовими святами та мандаринами?',
    hint: 'Прянощі для святкового настрою',
    options: ['Кориця та гвоздика', 'М’ята та евкаліпт', 'Лаванда та розмарин', 'Ваніль та перець'],
    correct: 0,
    explanation: 'Кориця, цитрусові та хвоя миттєво створюють святковий настрій.'
  },
  {
    question: 'Що роблять у новорічну ніч, коли б’ють куранти?',
    hint: 'Маленький таємний ритуал',
    options: ['Загадують бажання', 'Здають контрольні', 'Поливають газон', 'Складають валізу в школу'],
    correct: 0,
    explanation: 'Під бій годинника заведено загадувати найзаповітніше бажання!'
  },
  {
    question: 'Яке природне явище додає новорічній ночі особливої казковості?',
    hint: 'Білі пластівці за вікном',
    options: ['Пухнастий сніг', 'Піщана буря', 'Спекотна засуха', 'Листопад'],
    correct: 0,
    explanation: 'Сніг за вікном робить атмосферу по-справжньому зимовою.'
  },
  {
    question: 'Що найважливіше у новорічному квесті чи святі з друзями?',
    hint: 'Головний секрет перемоги',
    options: ['Командний дух і гарний настрій', 'Сон до ранку', 'Повна тиша', 'Ігнорування підказок'],
    correct: 0,
    explanation: 'Разом веселіше розгадувати будь-які загадки та зустрічати свято!'
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionCounter = document.getElementById('question-counter');
const scoreBadge = document.getElementById('score-badge');
const progressBar = document.getElementById('progress-bar');
const questionText = document.getElementById('question-text');
const questionHint = document.getElementById('question-hint');
const optionsList = document.getElementById('options-list');
const feedbackBox = document.getElementById('feedback-box');

function renderQuestion() {
  answered = false;
  feedbackBox.classList.add('hidden');
  nextBtn.classList.add('hidden');

  const item = questions[currentIndex];
  questionCounter.textContent = `Питання ${currentIndex + 1} з ${questions.length}`;
  scoreBadge.textContent = `✨ Бали: ${score}`;
  progressBar.style.width = `${(currentIndex / questions.length) * 100}%`;

  questionText.textContent = item.question;
  questionHint.textContent = item.hint;
  optionsList.innerHTML = '';

  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(idx, btn));
    optionsList.appendChild(btn);
  });
}

function handleAnswer(selectedIdx, clickedBtn) {
  if (answered) return;
  answered = true;

  const item = questions[currentIndex];
  const allBtns = optionsList.querySelectorAll('.option-btn');
  allBtns.forEach((b) => (b.disabled = true));

  feedbackBox.classList.remove('hidden');

  if (selectedIdx === item.correct) {
    score += 10;
    scoreBadge.textContent = `✨ Бали: ${score}`;
    clickedBtn.classList.add('correct');
    feedbackBox.textContent = `🎄 Правильно! +10 балів. ${item.explanation}`;
  } else {
    clickedBtn.classList.add('wrong');
    allBtns[item.correct].classList.add('correct');
    feedbackBox.textContent = `❄️ Майже! Правильна відповідь: «${item.options[item.correct]}». ${item.explanation}`;
  }

  nextBtn.textContent =
    currentIndex === questions.length - 1 ? 'Дізнатися результат 🎁' : 'Наступне питання →';
  nextBtn.classList.remove('hidden');
}

function showResult() {
  progressBar.style.width = '100%';
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');

  const maxScore = questions.length * 10;
  const emojiEl = document.getElementById('result-emoji');
  const titleEl = document.getElementById('result-title');
  const scoreEl = document.getElementById('result-score');
  const descEl = document.getElementById('result-desc');
  const promoEl = document.getElementById('promo-code');

  scoreEl.textContent = `Ваш результат у Room 5: ${score} з ${maxScore} балів`;

  if (score >= 50) {
    emojiEl.textContent = '🎅';
    titleEl.textContent = 'Головний Хранитель Room 5!';
    descEl.textContent =
      'Ти чудово відчуваєш святковий настрій і готовий до будь-яких зимових пригод та квестів!';
    promoEl.textContent = 'ROOM5-GOLD';
  } else if (score >= 30) {
    emojiEl.textContent = '❄️';
    titleEl.textContent = 'Зимовий Дослідник Room 5';
    descEl.textContent =
      'Святковий настрій уже поруч — ще трохи сніжинок, і ти готовий підкорювати новорічні загадки!';
    promoEl.textContent = 'ROOM5-SNOW';
  } else {
    emojiEl.textContent = '⛄';
    titleEl.textContent = 'Сонний Сніговик Room 5';
    descEl.textContent =
      'Схоже, ти ще грієшся під пледом біля ялинки. Спробуй ще раз та збери більше святкових балів!';
    promoEl.textContent = 'ROOM5-2027';
  }
}

startBtn.addEventListener('click', () => {
  currentIndex = 0;
  score = 0;
  startScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  renderQuestion();
});

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

restartBtn.addEventListener('click', () => {
  resultScreen.classList.add('hidden');
  startScreen.classList.remove('hidden');
});
