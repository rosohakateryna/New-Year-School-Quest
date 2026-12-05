// 1. Анімація снігопаду
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const flakes = Array.from({ length: 80 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 3 + 1,
  sy: Math.random() * 1.1 + 0.4,
  sx: (Math.random() - 0.5) * 0.6,
  o: Math.random() * 0.6 + 0.3
}));

function renderSnow() {
  ctx.clearRect(0, 0, width, height);
  for (const f of flakes) {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${f.o})`;
    ctx.fill();
    f.y += f.sy;
    f.x += f.sx;
    if (f.y > height) { f.y = -5; f.x = Math.random() * width; }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
  }
  requestAnimationFrame(renderSnow);
}
renderSnow();

// 2. Стан квест-кімнати Room 5
// Правильний фінальний код дверей: 749
const state = {
  hasKey: false,
  hasPoker: false,
  digit1: null, // 7 (від каміна)
  digit2: null, // 4 (від загадки біля годинника)
  digit3: null, // 9 (зі скрині, відкритої ключем з ялинки)
  secondsLeft: 600,
  activePuzzle: null
};

const modal = document.getElementById('modal');
const modalIcon = document.getElementById('modal-icon');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalPuzzle = document.getElementById('modal-puzzle');
const puzzleAnswer = document.getElementById('puzzle-answer');
const puzzleSubmit = document.getElementById('puzzle-submit');
const doorLock = document.getElementById('door-lock');
const modalFeedback = document.getElementById('modal-feedback');

// Таймер 10 хвилин
const timerEl = document.getElementById('timer');
setInterval(() => {
  if (state.secondsLeft > 0) {
    state.secondsLeft--;
    const m = String(Math.floor(state.secondsLeft / 60)).padStart(2, '0');
    const s = String(state.secondsLeft % 60).padStart(2, '0');
    timerEl.textContent = `${m}:${s}`;
  }
}, 1000);

function updateUI() {
  const invList = document.getElementById('inventory-list');
  const items = [];
  if (state.hasPoker) items.push('🪝 Камінна кочерга');
  if (state.hasKey) items.push('🗝️ Срібний ключ');

  invList.innerHTML = items.length
    ? items.map((i) => `<span class="inv-badge">${i}</span>`).join('')
    : '<span class="empty-note">Поки порожньо — натискай на предмети в кімнаті</span>';

  const cluesLog = document.getElementById('clues-log');
  cluesLog.innerHTML = `
    <li class="${state.digit1 ? 'found' : ''}">1-ша цифра: ${state.digit1 ? state.digit1 + ' (знайдено в каміні)' : 'ще не знайдено'}</li>
    <li class="${state.digit2 ? 'found' : ''}">2-га цифра: ${state.digit2 ? state.digit2 + ' (загадка годинника)' : 'ще не знайдено'}</li>
    <li class="${state.digit3 ? 'found' : ''}">3-тя цифра: ${state.digit3 ? state.digit3 + ' (зі скрині Санти)' : 'ще не знайдено'}</li>
  `;
}

function markSolved(objName, statusText) {
  const btn = document.querySelector(`[data-obj="${objName}"]`);
  btn.classList.add('solved');
  document.getElementById(`status-${objName}`).textContent = statusText;
}

function openModal({ icon, title, desc, showPuzzle = false, showDoor = false }) {
  modalIcon.textContent = icon;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modalFeedback.textContent = '';
  puzzleAnswer.value = '';

  modalPuzzle.classList.toggle('hidden', !showPuzzle);
  doorLock.classList.toggle('hidden', !showDoor);
  modal.classList.remove('hidden');
}

document.getElementById('close-modal').addEventListener('click', () => {
  modal.classList.add('hidden');
  state.activePuzzle = null;
});

// Обробка кліків по предметах кімнати
document.querySelectorAll('.room-obj').forEach((btn) => {
  btn.addEventListener('click', () => {
    const obj = btn.dataset.obj;
    state.activePuzzle = null;

    if (obj === 'letter') {
      state.hasPoker = true;
      markSolved('letter', 'Прочитано');
      updateUI();
      openModal({
        icon: '📜',
        title: 'Записка Кондуктора',
        desc: '«Якщо вогонь у каміні згас, дістань кочергою металеву табличку з попелу. А ключ від скрині висить високо на ялинці!» (Ти взяв кочергу в інвентар).'
      });
    }

    if (obj === 'fireplace') {
      if (!state.hasPoker) {
        openModal({
          icon: '🔥',
          title: 'Старий Камін',
          desc: 'У глибині каміна серед вугілля блищить металева табличка, але голими руками її не дістати — потрібна кочерга!'
        });
      } else {
        state.digit1 = '7';
        markSolved('fireplace', 'Цифра 7 знайдена');
        updateUI();
        openModal({
          icon: '🔥',
          title: 'Табличка з Каміна',
          desc: 'Ти підчепив табличку кочергою! На ній викарбувано: «Перша цифра коду від дверей — 7».'
        });
      }
    }

    if (obj === 'tree') {
      state.hasKey = true;
      markSolved('tree', 'Ключ знайдено');
      updateUI();
      openModal({
        icon: '🎄',
        title: 'Новорічна Ялинка',
        desc: 'Серед скляних кульок і гірлянд ти знайшов маленький Срібний ключ! Ним можна відкрити скриню.'
      });
    }

    if (obj === 'chest') {
      if (!state.hasKey) {
        openModal({
          icon: '🎁',
          title: 'Замкнена Скриня',
          desc: 'Масивна подарункова скриня зачинена на срібний замок. Пошукай ключ у кімнаті!'
        });
      } else {
        state.digit3 = '9';
        markSolved('chest', 'Цифра 9 знайдена');
        updateUI();
        openModal({
          icon: '🎁',
          title: 'Скриня Відкрита!',
          desc: 'Срібний ключ підійшов! Всередині лежить снігова куля з написом: «Третя (остання) цифра виходу — 9».'
        });
      }
    }

    if (obj === 'clock') {
      if (state.digit2) {
        openModal({
          icon: '🕰️',
          title: 'Старовинний Годинник',
          desc: 'Ти вже розгадав загадку годинника. Друга цифра коду — 4.'
        });
      } else {
        state.activePuzzle = 'clock';
        openModal({
          icon: '🕰️',
          title: 'Загадка Годинника',
          desc: 'На циферблаті напис: «Скільки тижнів у грудні або скільки сторін у снігової крижинки-квадрата? Напиши цифру, щоб отримати 2-гу цифру коду».',
          showPuzzle: true
        });
      }
    }

    if (obj === 'door') {
      openModal({
        icon: '🚪',
        title: 'Вихід із Room 5',
        desc: 'Введи 3-значний код, зібраний з підказок у кімнаті:',
        showDoor: true
      });
    }
  });
});

// Перевірка загадки годинника
puzzleSubmit.addEventListener('click', () => {
  if (state.activePuzzle === 'clock') {
    const val = puzzleAnswer.value.trim();
    if (val === '4') {
      state.digit2 = '4';
      markSolved('clock', 'Цифра 4 знайдена');
      updateUI();
      modalFeedback.style.color = '#86efac';
      modalFeedback.textContent = '✨ Вірно! Механізм клацнув: друга цифра коду — 4!';
    } else {
      modalFeedback.style.color = '#fca5a5';
      modalFeedback.textContent = '❄️ Невірно. Підказка: у грудні 4 повні тижні (відповідь: 4).';
    }
  }
});

// Автоперехід у кодовому замку дверей
const codeDigits = document.querySelectorAll('.code-digit');
codeDigits.forEach((inp, idx) => {
  inp.addEventListener('input', () => {
    inp.value = inp.value.replace(/\D/g, '');
    if (inp.value && idx < codeDigits.length - 1) codeDigits[idx + 1].focus();
  });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !inp.value && idx > 0) codeDigits[idx - 1].focus();
  });
});

// Відкриття фінальних дверей (код 749)
document.getElementById('unlock-door-btn').addEventListener('click', () => {
  const entered = Array.from(codeDigits).map((d) => d.value).join('');
  if (entered === '749') {
    modal.classList.add('hidden');
    document.getElementById('win-text').textContent =
      `Вітаємо! Ти розгадав усі загадки Room 5, відкрив кодовий замок (749) і встиг вибратися до бою курантів! Залишилось часу: ${timerEl.textContent}.`;
    document.getElementById('win-modal').classList.remove('hidden');
  } else {
    modalFeedback.style.color = '#fca5a5';
    modalFeedback.textContent = '🔒 Замок не піддається! Перевір усі 3 цифри в журналі підказок.';
  }
});

// Кнопка підказки
document.getElementById('hint-btn').addEventListener('click', () => {
  openModal({
    icon: '💡',
    title: 'Підказка по Room 5',
    desc: '1) Натисни на Записку Кондуктора та Ялинку, щоб зібрати предмети. 2) Кочергою перевір Камін. 3) Ключем відкрий Скриню. 4) Розгадай загадку Годинника. 5) Введи 3 цифри у Вихідних дверях!'
  });
});

// Перезапуск гри
document.getElementById('restart-game-btn').addEventListener('click', () => {
  location.reload();
});
