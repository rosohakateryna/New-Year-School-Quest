// 1. Анімація падаючого снігу на Canvas
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const snowflakes = Array.from({ length: 90 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 3 + 1,
  speedY: Math.random() * 1.2 + 0.4,
  speedX: (Math.random() - 0.5) * 0.6,
  opacity: Math.random() * 0.6 + 0.3
}));

function renderSnow() {
  ctx.clearRect(0, 0, width, height);
  for (const flake of snowflakes) {
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
    ctx.fill();

    flake.y += flake.speedY;
    flake.x += flake.speedX;

    if (flake.y > height) {
      flake.y = -5;
      flake.x = Math.random() * width;
    }
    if (flake.x > width) flake.x = 0;
    if (flake.x < 0) flake.x = width;
  }
  requestAnimationFrame(renderSnow);
}
renderSnow();

// 2. Автоперехід між полями введення кодового замка
const digits = document.querySelectorAll('.code-digit');
digits.forEach((input, idx) => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '');
    if (input.value && idx < digits.length - 1) {
      digits[idx + 1].focus();
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !input.value && idx > 0) {
      digits[idx - 1].focus();
    }
  });
});

// 3. Перевірка загадки (правильний код: 362)
// 12 / 4 = 3; кутів у сніжинки = 6; остання цифра числа 12 = 2
const checkCodeBtn = document.getElementById('check-code-btn');
const puzzleResult = document.getElementById('puzzle-result');
const promoInput = document.getElementById('promo-input');

checkCodeBtn.addEventListener('click', () => {
  const code = Array.from(digits).map((d) => d.value).join('');

  if (code === '362') {
    puzzleResult.style.color = '#38d399';
    puzzleResult.textContent = '✨ Вірно! Промокод SNOW2026 застосовано до форми бронювання!';
    promoInput.value = 'SNOW2026';
  } else {
    puzzleResult.style.color = '#ff6b7a';
    puzzleResult.textContent = '❄️ Невірний код. Перечитайте підказки уважніше!';
  }
});

// 4. Швидкий вибір квесту з картки
const questSelect = document.getElementById('quest-select');
document.querySelectorAll('.select-quest-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    questSelect.value = btn.dataset.quest;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });
});

// 5. Встановлення мінімальної дати бронювання (сьогодні)
const dateInput = document.getElementById('date-input');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;
dateInput.value = today;

// 6. Обробка форми бронювання та модальне вікно
const bookingForm = document.getElementById('booking-form');
const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');
const closeModalBtn = document.getElementById('close-modal-btn');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const quest = questSelect.value;
  const date = dateInput.value;
  const time = document.getElementById('time-select').value;
  const players = document.getElementById('players-select').value;
  const name = document.getElementById('name-input').value.trim();
  const promo = promoInput.value.trim().toUpperCase();

  const discountNote =
    promo === 'SNOW2026' ? ' Знижку 15% за промокодом SNOW2026 успішно активовано!' : '';

  modalText.textContent = `${name}, ви забронювали квест «${quest}» на ${date} о ${time} (${players}).${discountNote} Ми скоро зв'яжемося з вами!`;
  modal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
  bookingForm.reset();
  dateInput.value = today;
});
