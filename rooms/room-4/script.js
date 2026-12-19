// Стан гри
const gameState = {
    keys: 0,
    solved: {
        tree: false,
        fireplace: false,
        chest: false
    },
    inventory: [],
    seconds: 0,
    timerInterval: null,
    colorSequence: []
};

// Запуск таймера та снігу при завантаженні
window.onload = () => {
    startTimer();
    createSnowflakes();
};

function startTimer() {
    gameState.timerInterval = setInterval(() => {
        gameState.seconds++;
        const mins = String(Math.floor(gameState.seconds / 60)).padStart(2, '0');
        const secs = String(gameState.seconds % 60).padStart(2, '0');
        document.getElementById('timer').textContent = `${mins}:${secs}`;
    }, 1000);
}

function createSnowflakes() {
    const snowContainer = document.getElementById('snow');
    for (let i = 0; i < 35; i++) {
        const flake = document.createElement('div');
        flake.classList.add('snowflake');
        flake.textContent = '❄';
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.fontSize = (Math.random() * 12 + 10) + 'px';
        flake.style.animationDuration = (Math.random() * 5 + 5) + 's';
        flake.style.animationDelay = Math.random() * 5 + 's';
        snowContainer.appendChild(flake);
    }
}

// Відкриття модального вікна з загадкою
function openPuzzle(type) {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const desc = document.getElementById('modal-desc');
    const area = document.getElementById('modal-interactive-area');
    const feedback = document.getElementById('modal-feedback');

    feedback.textContent = '';
    area.innerHTML = '';

    if (gameState.solved[type]) {
        title.textContent = 'Вже розгадано!';
        desc.textContent = 'Ви вже забрали ключ із цього місця.';
        modal.style.display = 'flex';
        return;
    }

    if (type === 'tree') {
        title.textContent = '🎄 Гірлянда на Ялинці';
        desc.innerHTML = 'На бирці біля ялинки написано: <em>«Засвіти вогники у порядку новорічного настрою: <strong>Хвоя ➔ Золото ➔ Рубін</strong>»</em>.';
        gameState.colorSequence = [];
        area.innerHTML = `
            <div class="color-buttons">
                <button class="color-btn" style="background-color: var(--bright-crimson);" onclick="checkColor('red')" title="Рубін"></button>
                <button class="color-btn" style="background-color: var(--pine-green);" onclick="checkColor('green')" title="Хвоя"></button>
                <button class="color-btn" style="background-color: var(--festive-gold);" onclick="checkColor('gold')" title="Золото"></button>
            </div>
            <p id="seq-display" style="font-size: 0.9rem; color: var(--caramel-tan);">Натиснуто: 0 / 3</p>
        `;
    } else if (type === 'fireplace') {
        title.textContent = '🔥 Загадка Старого Каміна';
        desc.innerHTML = 'На камінній полиці викарбувано загадку:<br><br><em>«Взимку гріє, навесні тане, влітку вмирає, восени оживає. Що це?»</em>';
        area.innerHTML = `
            <input type="text" id="riddle-answer" class="puzzle-input" placeholder="Введіть відповідь...">
            <br>
            <button class="btn-action" onclick="checkRiddle()">Перевірити</button>
        `;
    } else if (type === 'chest') {
        title.textContent = '🎁 Кодовий Замок Скрині';
        desc.innerHTML = 'Скриня вимагає 4-значний код.<br>Підказка на кришці: <em>«Година опівночі (двома цифрами у 24-годинному форматі) + Скільки місяців у році (2 цифри)»</em>.';
        area.innerHTML = `
            <input type="text" id="code-answer" class="puzzle-input" maxlength="4" placeholder="0000">
            <br>
            <button class="btn-action" onclick="checkCode()">Відкрити замок</button>
        `;
    }

    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Логіка загадки 1: Ялинка
function checkColor(color) {
    const correctOrder = ['green', 'gold', 'red'];
    const feedback = document.getElementById('modal-feedback');
    gameState.colorSequence.push(color);

    document.getElementById('seq-display').textContent = `Натиснуто: ${gameState.colorSequence.length} / 3`;

    if (gameState.colorSequence.length === 3) {
        if (JSON.stringify(gameState.colorSequence) === JSON.stringify(correctOrder)) {
            solvePuzzle('tree', '🗝️ Смарагдовий ключ', 'Гірлянда засяяла! Ви знайшли Смарагдовий ключ.');
        } else {
            feedback.style.color = 'var(--bright-crimson)';
            feedback.textContent = 'Невірний порядок вогників! Спробуйте ще раз.';
            gameState.colorSequence = [];
            document.getElementById('seq-display').textContent = 'Натиснуто: 0 / 3';
        }
    }
}

// Логіка загадки 2: Камін
function checkRiddle() {
    const input = document.getElementById('riddle-answer').value.trim().toLowerCase();
    const feedback = document.getElementById('modal-feedback');

    if (input === 'сніг' || input === 'снег') {
        solvePuzzle('fireplace', '🗝️ Вогняний ключ', 'Вугілля розступилося, і ви дістали Вогняний ключ!');
    } else {
        feedback.style.color = 'var(--bright-crimson)';
        feedback.textContent = 'Ні, це не те. Подумайте про зимову погоду!';
    }
}

// Логіка загадки 3: Скриня
function checkCode() {
    const code = document.getElementById('code-answer').value.trim();
    const feedback = document.getElementById('modal-feedback');

    // У 24-годинному форматі опівніч = 00, місяців = 12 -> 0012
    if (code === '0012') {
        solvePuzzle('chest', '🗝️ Золотий ключ', 'Клац! Скриня відчинилася, всередині лежав Золотий ключ.');
    } else {
        feedback.style.color = 'var(--bright-crimson)';
        feedback.textContent = 'Код не підходить. Підказка: опівніч у 24-годинному форматі — це 00.';
    }
}

// Зарахування розгаданої загадки
function solvePuzzle(type, itemName, logMessage) {
    gameState.solved[type] = true;
    gameState.keys++;
    gameState.inventory.push(itemName);

    // Оновлення інтерфейсу
    document.getElementById('keys-count').textContent = gameState.keys;
    const badge = document.getElementById(`badge-${type}`);
    badge.textContent = '✅ Відкрито';
    badge.classList.add('solved');

    document.getElementById('story-log').textContent = logMessage;
    updateInventoryUI();

    if (gameState.keys === 3) {
        const doorBadge = document.getElementById('badge-door');
        doorBadge.textContent = '🔓 Можна вийти!';
        doorBadge.classList.add('solved');
    }

    const feedback = document.getElementById('modal-feedback');
    feedback.style.color = 'var(--pine-green)';
    feedback.textContent = 'Успіх! Ключ додано до інвентарю.';

    setTimeout(closeModal, 1300);
}

function updateInventoryUI() {
    const invContainer = document.getElementById('inventory');
    invContainer.innerHTML = '';
    gameState.inventory.forEach(item => {
        const span = document.createElement('span');
        span.classList.add('inv-item');
        span.textContent = item;
        invContainer.appendChild(span);
    });
}

// Спроба вийти з кімнати
function tryExit() {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const desc = document.getElementById('modal-desc');
    const area = document.getElementById('modal-interactive-area');
    const feedback = document.getElementById('modal-feedback');

    feedback.textContent = '';

    if (gameState.keys < 3) {
        title.textContent = '🚪 Двері замкнені';
        desc.textContent = `Вам потрібно зібрати всі 3 ключі, щоб відчинити двері. Зараз у вас: ${gameState.keys} з 3.`;
        area.innerHTML = '';
    } else {
        clearInterval(gameState.timerInterval);
        const finalTime = document.getElementById('timer').textContent;
        title.textContent = '🎉 Вітаємо з перемогою!';
        desc.innerHTML = `Кімнату №4 завершено, перейдемо до 5!<br><br>Ви успішно розгадали всі таємниці Зимового Кабінету за <strong>${finalTime}</strong>!<br>З прийдешнім Новим Роком! 🥂✨`;
        area.innerHTML = `
            <a href="../room-5/" class="btn-action" style="text-decoration: none; display: inline-block; margin-right: 8px;">До кімнати №5 →</a>
            <button class="btn-action" onclick="location.reload()">Зіграти ще раз</button>
        `;
    }

    modal.style.display = 'flex';
}
