const collectedDigits = [];
let timerInterval;
let secondsLeft = 45 * 60; // 45 хвилин

// Генерація снігу
function createSnowflakes() {
    const snowContainer = document.getElementById('snow-container');
    for (let i = 0; i < 40; i++) {
        const flake = document.createElement('div');
        flake.classList.add('snowflake');
        const size = Math.random() * 5 + 3;
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        flake.style.left = `${Math.random() * 100}vw`;
        flake.style.animationDuration = `${Math.random() * 6 + 5}s`;
        flake.style.animationDelay = `${Math.random() * 5}s`;
        flake.style.opacity = Math.random() * 0.7 + 0.3;
        snowContainer.appendChild(flake);
    }
}

// Запуск зворотного відліку
function startTimer() {
    const timerDisplay = document.getElementById('timer');
    timerInterval = setInterval(() => {
        secondsLeft--;
        const mins = Math.floor(secondsLeft / 60);
        const secs = secondsLeft % 60;
        timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        
        if (secondsLeft <= 0) {
            clearInterval(timerInterval);
            alert('Час вичерпано! Але ви все одно можете завершити квест.');
        }
    }, 1000);
}

function showScreen(screenId) {
    document.querySelectorAll('.card').forEach(card => card.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function startQuest() {
    startTimer();
    showScreen('step-1');
}

// Інтерактивний вибір на столі (Етап 1)
function inspectItem(itemType) {
    const msg = document.getElementById('msg-1');
    const riddleBox = document.getElementById('riddle-1-box');
    
    if (itemType === 'cup') {
        msg.textContent = '';
        riddleBox.style.display = 'block';
    } else if (itemType === 'journal') {
        msg.textContent = '📖 Звичайний класний журнал заповнений оцінками. Нічого підозрілого.';
    } else if (itemType === 'globe') {
        msg.textContent = '🌍 На глобусі хтось позначив Антарктиду новорічною капелюшкою.';
    } else if (itemType === 'lamp') {
        msg.textContent = '💡 Лампа світить занадто яскраво, але підказки тут немає.';
    }
}

// Перевірка етапів
function checkStep(step) {
    const input = document.getElementById(`ans-${step}`);
    const msg = document.getElementById(`msg-${step}`);
    const value = input.value.trim();

    msg.textContent = '';

    if (step === 1) {
        if (value === '5') {
            collectedDigits[0] = 5;
            showScreen('step-2');
        } else {
            msg.textContent = '🤔 Неправильно. Порахуйте літери у відгадці ("кава" = 4) та додайте 1.';
        }
    } 
    else if (step === 2) {
        if (value === '6') {
            collectedDigits[1] = 6;
            showScreen('step-3');
        } else {
            msg.textContent = '❄️ Помилка в обчисленнях. Перевірте рівняння ще раз!';
        }
    } 
    else if (step === 3) {
        if (value === '8') {
            collectedDigits[2] = 8;
            showScreen('step-4');
        } else {
            msg.textContent = '🎅 Перевірте суму порядкових номерів першої та останньої літер розшифрованого слова.';
        }
    } 
    else if (step === 4) {
        if (value === '4') {
            collectedDigits[3] = 4;
            renderHints();
            showScreen('safe-screen');
        } else {
            msg.textContent = '💡 Уважно перерахуйте саме зелені вогники нагорі сторінки!';
        }
    }
}

function renderHints() {
    const hintsDisplay = document.getElementById('hints-display');
    hintsDisplay.innerHTML = '';
    collectedDigits.forEach((digit, index) => {
        const badge = document.createElement('div');
        badge.className = 'hint-digit';
        badge.textContent = digit;
        hintsDisplay.appendChild(badge);
    });
}

function openSafe() {
    const codeInput = document.getElementById('safe-code').value.trim();
    const msgSafe = document.getElementById('msg-safe');

    if (codeInput === '5684') {
        clearInterval(timerInterval);
        const finalSecs = 45 * 60 - secondsLeft;
        const finalMins = Math.floor(finalSecs / 60);
        const finalSecRem = finalSecs % 60;
        document.getElementById('final-time').textContent = `${finalMins} хв ${finalSecRem} сек`;
        
        showScreen('win-screen');
    } else {
        msgSafe.textContent = '🔒 Невірний код сейфа! Перевірте зібрані цифри (має бути 5684).';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    createSnowflakes();
    
    for (let i = 1; i <= 4; i++) {
        const input = document.getElementById(`ans-${i}`);
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') checkStep(i);
            });
        }
    }

    const safeInput = document.getElementById('safe-code');
    if (safeInput) {
        safeInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') openSafe();
        });
    }
});