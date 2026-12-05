// Змінні стану квесту
let currentStep = 0;
let codes = [];
let timerInterval;
let timeLeft = 45 * 60; // 45 хвилин

// Запуск снігопаду при завантаженні
window.onload = function() {
    createSnowflakes();
    autoCalculateGreenLights();
};

function createSnowflakes() {
    const snowContainer = document.getElementById('snow-container');
    const count = 35;
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.classList.add('snowflake');
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = -10 + 'px';
        const size = Math.random() * 6 + 4 + 'px';
        star.style.width = size;
        star.style.height = size;
        star.style.animationDuration = Math.random() * 5 + 3 + 's';
        star.style.animationDelay = Math.random() * 5 + 's';
        snowContainer.appendChild(star);
    }
}

// Автоматичний підрахунок зелених лампочок на гірлянді для завдання №4
let correctGreenCount = 0;
function autoCalculateGreenLights() {
    const garlandItems = document.querySelectorAll('.garland li');
    garlandItems.forEach((item, index) => {
        // Парні індекси (0, 2, 4...) це зелені лампочки за CSS-правилами
        if (index % 2 !== 0) {
            correctGreenCount++;
        }
    });
}

function startQuest() {
    document.getElementById('intro-screen').classList.remove('active');
    document.getElementById('step-1').classList.add('active');
    currentStep = 1;
    startTimer();
}

function startTimer() {
    const timerDisplay = document.getElementById('timer');
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert('Час вичерпано! Свято не врятовано 😢');
            location.reload();
            return;
        }
        timeLeft--;
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

// Дія при кліку на предмети у 1 етапі
function inspectItem(itemType) {
    if (itemType === 'cup') {
        document.getElementById('riddle-1-box').style.display = 'block';
        document.getElementById('msg-1').textContent = '';
    } else {
        const names = {
            'journal': 'Журнал заповнено на оцінки, але підказки тут немає.',
            'globe': 'Земна куля обертається, проте сейф відкриває інший предмет.',
            'lamp': 'Настільна лампа світить яскраво, але шукати треба на дні посуду.'
        };
        document.getElementById('msg-1').style.color = '#7a0008';
        document.getElementById('msg-1').textContent = names[itemType];
    }
}

// Перевірка завдань
function checkStep(stepNum) {
    let userAns;
    let msgEl = document.getElementById(`msg-${stepNum}`);

    if (stepNum === 1) {
        userAns = parseInt(document.getElementById('ans-1').value);
        // Слово "кава" має 4 літери. 4 + 1 = 5
        if (userAns === 5) {
            codes.push(5);
            nextStep(1, 2);
        } else {
            msgEl.textContent = '❌ Неправильно. Уважно прочитайте підказку про довжину слова!';
        }
    } 
    else if (stepNum === 2) {
        userAns = parseInt(document.getElementById('ans-2').value);
        // Умова задачі: x - (x/3 - 2) - остача... В результаті виходить 30 зошитів спочатку. Остання цифра — 0.
        if (userAns === 0) {
            codes.push(0);
            nextStep(2, 3);
        } else {
            msgEl.textContent = '❌ Помилка в рівнянні. Перерахуйте кількість зошитів ще раз!';
        }
    } 
    else if (stepNum === 3) {
        userAns = parseInt(document.getElementById('ans-3').value);
        // "ФРЕХЛІ" розшифровується як "КУХНЯ" (або за зсувом -3: Ф(23)->В, Р(21)->О, Е(6)->Б... Або анаграма слова. Сума Ф(23) та І(11) = 34 -> 3+4 = 7)
        if (userAns === 7) {
            codes.push(7);
            nextStep(3, 4);
        } else {
            msgEl.textContent = '❌ Невірна цифра. Перевірте суму букв за українським алфавітом.';
        }
    } 
    else if (stepNum === 4) {
        userAns = parseInt(document.getElementById('ans-4').value);
        if (userAns === correctGreenCount) {
            codes.push(correctGreenCount);
            showSafeScreen();
        } else {
            msgEl.textContent = '❌ Помилка! Порахуйте зелені вогники на гірлянді зверху сторінки.';
        }
    }
}

function nextStep(current, next) {
    document.getElementById(`step-${current}`).classList.remove('active');
    document.getElementById(`step-${next}`).classList.add('active');
}

let selectedCode = [];

function showSafeScreen() {
    document.getElementById('step-4').classList.remove('active');
    document.getElementById('safe-screen').classList.add('active');
    
    // Перемішуємо знайдені цифри [5, 0, 7, 6], щоб гравець сам зібрав правильний порядок
    const shuffled = [...codes].sort(() => Math.random() - 0.5);
    
    const hintsDisplay = document.getElementById('hints-display');
    hintsDisplay.innerHTML = '';
    
    shuffled.forEach((digit, index) => {
        const ball = document.createElement('div');
        ball.classList.add('hint-digit');
        ball.textContent = digit;
        ball.id = `ball-${index}`;
        ball.onclick = () => selectDigit(digit, ball.id);
        hintsDisplay.appendChild(ball);
    });
}

function selectDigit(digit, ballId) {
    if (selectedCode.length >= 4) return;
    
    selectedCode.push(digit);
    document.getElementById(ballId).classList.add('used');
    updateSafeSlots();
    document.getElementById('msg-safe').textContent = '';
}

function updateSafeSlots() {
    const slots = document.querySelectorAll('#safe-slots .slot');
    slots.forEach((slot, index) => {
        slot.textContent = selectedCode[index] !== undefined ? selectedCode[index] : '?';
    });
}

function resetSafeCode() {
    selectedCode = [];
    updateSafeSlots();
    document.querySelectorAll('.hint-digit').forEach(ball => {
        ball.classList.remove('remove', 'used');
        ball.classList.remove('used');
    });
    document.getElementById('msg-safe').textContent = '';
}

function openSafe() {
    const msgSafe = document.getElementById('msg-safe');

    if (selectedCode.length < 4) {
        msgSafe.textContent = '⚠️ Спочатку заповніть усі 4 комірки замка!';
        return;
    }

    // Правильний порядок за підказкою: вогники (6), порожнеча (0), сімка (7), кава (5) -> 6075
    const targetCode = `${codes[3]}${codes[1]}${codes[2]}${codes[0]}`;
    const enteredCode = selectedCode.join('');

    if (enteredCode === targetCode) {
        clearInterval(timerInterval);
        let elapsed = (45 * 60) - timeLeft;
        let min = Math.floor(elapsed / 60);
        let sec = elapsed % 60;
        document.getElementById('final-time').textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
        
        document.getElementById('safe-screen').classList.remove('active');
        document.getElementById('win-screen').classList.add('active');
    } else {
        msgSafe.textContent = '❌ Невірна послідовність! Уважно перечитайте підказку та натисніть «Скинути».';
    }
}