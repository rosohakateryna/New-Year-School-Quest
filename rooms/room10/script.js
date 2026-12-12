const number = 10;
const next = "../room-11/index.html"; // Або "../finale/index.html", якщо після вас фінал

const FINAL_ROWS = 10;
const FINAL_COLS = 10;

// 1. ЯЛИНКА (гор, рядок 1, кол 1..6)
// 2. МОРОЗ (верт, кол 4, рядок 5..9)
// 3. СНІГОВИК (гор, рядок 6, кол 0..7)
// 4. МАНДАРИН (верт, кол 6, рядок 0..7)
// 5. САЛЮТ (гор, рядок 4, кол 5..9)
const GRID_DATA = [
  ['',  '',  '',  '',  '',  '',  'М', '',  '',  ''],
  ['',  'Я', 'Л', 'И', 'Н', 'К', 'А', '',  '',  ''],
  ['',  '',  '',  '',  '',  '',  'Н', '',  '',  ''],
  ['',  '',  '',  '',  '',  '',  'Д', '',  '',  ''],
  ['',  '',  '',  '',  '',  'С', 'А', 'Л', 'Ю', 'Т'],
  ['',  '',  '',  '',  'М', '',  'Р', '',  '',  ''],
  ['С', 'Н', 'І', 'Г', 'О', 'В', 'И', 'К', '',  ''],
  ['',  '',  '',  '',  'Р', '',  'Н', '',  '',  ''],
  ['',  '',  '',  '',  'О', '',  '',  '',  '',  ''],
  ['',  '',  '',  '',  'З', '',  '',  '',  '',  '']
];

const NUMBERS = { '1-1': '1', '5-4': '2', '6-0': '3', '0-6': '4', '4-5': '5' };
let attempts = 5;
let wrongChecks = 0;
let hintsLeft = 2;
let secondsLeft = 600;
let timerInterval = null;
let currentDir = 'H';
const inputsMap = {};

const gridEl = document.getElementById('crossword-grid');
const heartsEl = document.getElementById('hearts');
const attemptsTextEl = document.getElementById('attempts-text');
const timerEl = document.getElementById('timer');
const dispatchMsgEl = document.getElementById('dispatch-msg');
const hintBtn = document.getElementById('hint-btn');
const hintsLeftEl = document.getElementById('hints-left');
const hintBlockEl = document.getElementById('hint');
const hintTextEl = document.getElementById('hint-text');
const checkBtn = document.getElementById('check-btn');
const gameScreen = document.getElementById('game-screen');
const winScreen = document.getElementById('win-screen');
const nextLinkEl = document.getElementById('next-link');
const restartBtn = document.getElementById('restart-btn');
const segments = document.querySelectorAll('.seg');

nextLinkEl.href = next;

function detectDirection(r, c) {
  const hasRight = Boolean(inputsMap[`${r}-${c + 1}`]);
  const hasLeft = Boolean(inputsMap[`${r}-${c - 1}`]);
  const hasDown = Boolean(inputsMap[`${r + 1}-${c}`]);
  const hasUp = Boolean(inputsMap[`${r - 1}-${c}`]);

  if ((hasRight || hasLeft) && !(hasDown || hasUp)) return 'H';
  if ((hasDown || hasUp) && !(hasRight || hasLeft)) return 'V';
  if (currentDir === 'H' && hasRight) return 'H';
  if (currentDir === 'V' && hasDown) return 'V';
  return hasRight ? 'H' : 'V';
}

function moveFocus(r, c, step) {
  const nextR = currentDir === 'V' ? r + step : r;
  const nextC = currentDir === 'H' ? c + step : c;
  const nextInput = inputsMap[`${nextR}-${nextC}`];
  if (nextInput) {
    nextInput.focus();
    nextInput.select();
  }
}

function buildGrid() {
  gridEl.innerHTML = '';
  for (let r = 0; r < FINAL_ROWS; r++) {
    for (let c = 0; c < FINAL_COLS; c++) {
      const letter = GRID_DATA[r][c];
      if (!letter) {
        const empty = document.createElement('div');
        empty.className = 'cell-empty';
        gridEl.appendChild(empty);
        continue;
      }
      const wrap = document.createElement('div');
      wrap.className = 'cell-wrap';
      if (NUMBERS[`${r}-${c}`]) {
        const badge = document.createElement('span');
        badge.className = 'cell-num';
        badge.textContent = NUMBERS[`${r}-${c}`];
        wrap.appendChild(badge);
      }
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 1;
      input.className = 'cell-input';

      input.addEventListener('focus', () => {
        currentDir = detectDirection(r, c);
      });

      input.addEventListener('input', (e) => {
        e.target.classList.remove('wrong');
        const clean = e.target.value.replace(/[^а-яА-ЯёЁіІїЇєЄґҐ]/g, '').toUpperCase();
        e.target.value = clean;
        updateProgressSegments();
        if (clean.length === 1) {
          moveFocus(r, c, 1);
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value) {
          e.preventDefault();
          moveFocus(r, c, -1);
        } else if (e.key === 'ArrowRight') {
          currentDir = 'H';
          if (inputsMap[`${r}-${c + 1}`]) inputsMap[`${r}-${c + 1}`].focus();
        } else if (e.key === 'ArrowLeft') {
          currentDir = 'H';
          if (inputsMap[`${r}-${c - 1}`]) inputsMap[`${r}-${c - 1}`].focus();
        } else if (e.key === 'ArrowDown') {
          currentDir = 'V';
          if (inputsMap[`${r + 1}-${c}`]) inputsMap[`${r + 1}-${c}`].focus();
        } else if (e.key === 'ArrowUp') {
          currentDir = 'V';
          if (inputsMap[`${r - 1}-${c}`]) inputsMap[`${r - 1}-${c}`].focus();
        }
      });

      inputsMap[`${r}-${c}`] = input;
      wrap.appendChild(input);
      gridEl.appendChild(wrap);
    }
  }
}

function updateHearts() {
  heartsEl.textContent = '❤️'.repeat(Math.max(0, attempts)) + '🖤'.repeat(Math.max(0, 5 - attempts));
  attemptsTextEl.textContent = `(${attempts}/5)`;
}

function updateProgressSegments() {
  const words = [
    [[1,1],[1,2],[1,3],[1,4],[1,5],[1,6]],
    [[5,4],[6,4],[7,4],[8,4],[9,4]],
    [[6,0],[6,1],[6,2],[6,3],[6,4],[6,5],[6,6],[6,7]],
    [[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6]],
    [[4,5],[4,6],[4,7],[4,8],[4,9]]
  ];
  words.forEach((coords, idx) => {
    const isSolved = coords.every(([r, c]) => (inputsMap[`${r}-${c}`].value || '').toUpperCase() === GRID_DATA[r][c]);
    segments[idx].classList.toggle('active', isSolved);
  });
}

hintBtn.addEventListener('click', () => {
  if (hintsLeft <= 0) return;
  const unsolvedKeys = Object.keys(inputsMap).filter((key) => {
    const [r, c] = key.split('-').map(Number);
    return (inputsMap[key].value || '').toUpperCase() !== GRID_DATA[r][c];
  });
  if (!unsolvedKeys.length) return;
  const randomKey = unsolvedKeys[Math.floor(Math.random() * unsolvedKeys.length)];
  const [r, c] = randomKey.split('-').map(Number);
  inputsMap[randomKey].value = GRID_DATA[r][c];
  inputsMap[randomKey].classList.remove('wrong');
  inputsMap[randomKey].classList.add('correct');
  hintsLeft--;
  hintsLeftEl.textContent = hintsLeft;
  hintTextEl.textContent = `Відкрито літеру «${GRID_DATA[r][c]}»! Залишилось підказок: ${hintsLeft}.`;
  if (hintsLeft === 0) hintBtn.disabled = true;
  updateProgressSegments();
});

checkBtn.addEventListener('click', () => {
  let allCorrect = true, emptyCount = 0;
  Object.keys(inputsMap).forEach((key) => {
    const [r, c] = key.split('-').map(Number);
    const input = inputsMap[key];
    const userVal = (input.value || '').trim().toUpperCase();
    if (!userVal) {
      emptyCount++; allCorrect = false; input.classList.remove('correct', 'wrong');
    } else if (userVal === GRID_DATA[r][c]) {
      input.classList.remove('wrong'); input.classList.add('correct');
    } else {
      allCorrect = false; input.classList.remove('correct'); input.classList.add('wrong');
    }
  });
  updateProgressSegments();

  if (allCorrect) {
    clearInterval(timerInterval);
    document.getElementById('final-mistakes').textContent = `${5 - attempts} з 5`;
    document.getElementById('final-time').textContent = timerEl.textContent;
    gameScreen.classList.add('hidden');
    winScreen.classList.remove('hidden');
    dispatchMsgEl.textContent = `🎄 Вітаємо! Кімнату №${number} пройдено!`;
    return;
  }

  attempts--;
  wrongChecks++;
  updateHearts();
  gridEl.classList.remove('shake');
  void gridEl.offsetWidth;
  gridEl.classList.add('shake');

  // За правилами квесту: після 3-ї помилки автоматично відкривається блок id="hint"
  if (wrongChecks >= 3 && hintBlockEl) {
    hintBlockEl.hidden = false;
  }

  if (attempts <= 0) {
    dispatchMsgEl.textContent = '❌ Спроби закінчилися! Поле скинуто — спробуйте ще раз.';
    setTimeout(resetGame, 1500);
  } else {
    dispatchMsgEl.textContent = emptyCount > 0
      ? `⚠️ Залишилось порожніх клітинок: ${emptyCount}. Спроб: ${attempts}.`
      : `❌ Є помилки (підсвічено червоним). Спроб: ${attempts}.`;
  }
});

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (secondsLeft <= 0) { clearInterval(timerInterval); resetGame(); return; }
    secondsLeft--;
    timerEl.textContent = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;
  }, 1000);
}

function resetGame() {
  attempts = 5;
  wrongChecks = 0;
  hintsLeft = 2;
  secondsLeft = 600;
  hintsLeftEl.textContent = hintsLeft;
  hintBtn.disabled = false;
  if (hintBlockEl) hintBlockEl.hidden = true;
  hintTextEl.textContent = 'Натисніть на кнопку, щоб відкрити випадкову літеру, або введіть 3 рази неправильно для підказки.';
  dispatchMsgEl.textContent = '🎄 Заповніть усі клітинки кросворда та натисніть «Перевірити відповіді».';
  winScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  updateHearts(); buildGrid(); updateProgressSegments(); startTimer();
}

restartBtn.addEventListener('click', resetGame);
buildGrid(); updateHearts(); startTimer();  
