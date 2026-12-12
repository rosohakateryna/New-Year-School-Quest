// База ускладнених завдань для квесту
const puzzles = {
    1: {
        title: "🎄 Загадка Святкової Ялинки (Математика)",
        text: "Для прикрашання шкільної ялинки закупили менше ніж 50 кульок. Якщо розкласти їх у коробки по 6 штук — залишиться 1 зайва кулька. Якщо розкласти по 8 штук — також залишиться 1 зайва кулька. Скільки всього десятків у цьому числі? (Знайдіть кількість кульок і впишіть лише першу цифру цього двоцифрового числа).",
        answer: ["4", "чотири"],
        hint: "Знайдіть число до 50, яке ділиться і на 6, і на 8 без остачі (найменше спільне кратне 6 і 8), а потім додайте 1. Відповіддю є перша цифра отриманого числа (кількість десятків).",
        codeDigit: 4,
        solved: false
    },
    2: {
        title: "🕰️ Загадка Старовинного Годинника (Логіка часу)",
        text: "Годинник у вчительській поспішає на 4 хвилини за кожну годину. О 12:00 дня його виставили точно. Котру годину покаже цей годинник, коли насправді буде 19:00? (Введіть лише число хвилин, яке показуватиме стрілка, поділене на 4).",
        answer: ["7", "сім"],
        hint: "З 12:00 до 19:00 минуло 7 годин. За кожну годину годинник втік уперед на 4 хвилини (7 × 4 = 28 хвилин). Тепер поділіть ці хвилини на 4.",
        codeDigit: 7,
        solved: false
    },
    3: {
        title: "📜 Загадка Сувою з Шифром (Кмітливість та мова)",
        text: "Розшифруйте анаграму новорічного слова: «А Н І Д М Н А Р». Скільки приголосних звуків у цьому слові? (Уважно порахуйте саме приголосні).",
        answer: ["5", "п'ять"],
        hint: "Слово — МАНДАРИН. Порахуйте приголосні літери в цьому слові.",
        codeDigit: 5,
        solved: false
    },
    4: {
        title: "🕯️ Загадка Різдвяного Свічника (Комбінаторика)",
        text: "На святковому столі стоїть свічник на 3 свічки (червону, зелену і золоту). Скількома різними способами можна розставити ці три свічки в ряд? Додайте до отриманої кількості способів ще 3.",
        answer: ["9", "дев'ять"],
        hint: "Три різні предмети в ряд можна розставити 6 способами (1×2×3 = 6). Не забудьте додати ще 3, як вказано в умові!",
        codeDigit: 9,
        solved: false
    }
};

let currentPuzzleId = null;
let lockValues = [0, 0, 0, 0];

// Фінальний код за віршованою загадкою: Свічник (9) -> Годинник (7) -> Сувій (5) -> Ялинка (4)
const correctCode = [9, 7, 5, 4];

// Відкриття модального вікна із завданням
function openPuzzle(id) {
    currentPuzzleId = id;
    const puzzle = puzzles[id];

    document.getElementById("puzzle-title").innerText = puzzle.title;
    document.getElementById("puzzle-text").innerText = puzzle.text;
    document.getElementById("puzzle-answer").value = "";
    
    const hintEl = document.getElementById("hint-text");
    hintEl.innerText = "💡 Підказка: " + puzzle.hint;
    hintEl.classList.add("hidden");
    
    document.getElementById("feedback-text").innerText = "";
    document.getElementById("puzzle-modal").classList.remove("hidden");
}

// Закриття модального вікна
function closeModal() {
    document.getElementById("puzzle-modal").classList.add("hidden");
}

// Показати підказку
function showHint() {
    document.getElementById("hint-text").classList.remove("hidden");
}

// Перевірка відповіді на загадку
function checkAnswer() {
    const userAnswer = document.getElementById("puzzle-answer").value.trim().toLowerCase();
    const puzzle = puzzles[currentPuzzleId];
    const feedback = document.getElementById("feedback-text");

    if (puzzle.answer.includes(userAnswer)) {
        feedback.style.color = "#2ecc71";
        feedback.innerText = `✨ Блискуче! Відповідь правильна! Ви отримали цифру: ${puzzle.codeDigit}`;
        
        puzzle.solved = true;
        
        // Оновлюємо слот в інвентарі
        const slot = document.getElementById(`slot-${currentPuzzleId}`);
        slot.innerText = puzzle.codeDigit;
        slot.classList.add("solved");

        // Позначаємо предмет як пройдений
        document.getElementById(`item-${currentPuzzleId}`).classList.add("done");

        setTimeout(() => {
            closeModal();
        }, 1600);
    } else {
        feedback.style.color = "#ff6b6b";
        feedback.innerText = "❌ Поки що невірно. Перечитайте умову або скористайтеся підказкою!";
    }
}

// Керування інтерактивним кодовим замком
function changeLockDigit(index, delta) {
    lockValues[index] = (lockValues[index] + delta + 10) % 10;
    document.getElementById(`lock-${index}`).innerText = lockValues[index];
}

// Перевірка фінального коду на дверях
function checkFinalCode() {
    const messageEl = document.getElementById("lock-message");
    const nextBtn = document.getElementById("next-room-btn");

    if (lockValues.join("") === correctCode.join("")) {
        messageEl.style.color = "#2ecc71";
        messageEl.innerText = "🎄 Браво! Ви розгадали і задачі, і секретний порядок! Шлях до 9-ї кімнати відкрито!";
        nextBtn.classList.remove("hidden");
    } else {
        messageEl.style.color = "#ff6b6b";
        messageEl.innerText = "🔒 Замок не піддається. Уважно прочитайте вірш-підказку про порядок цифр!";
    }
}

// Генератор снігопаду на фоні
function createSnowflakes() {
    const snowContainer = document.getElementById("snow-container");
    const snowflakeChars = ["❄", "❅", "❆", "✨"];

    setInterval(() => {
        const snowflake = document.createElement("div");
        snowflake.classList.add("snowflake");
        snowflake.innerText = snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)];
        snowflake.style.left = Math.random() * 100 + "vw";
        snowflake.style.fontSize = (Math.random() * 16 + 10) + "px";
        snowflake.style.animationDuration = (Math.random() * 4 + 3) + "s";
        snowflake.style.opacity = Math.random() * 0.8 + 0.2;

        snowContainer.appendChild(snowflake);

        setTimeout(() => {
            snowflake.remove();
        }, 7000);
    }, 180);
}

createSnowflakes();
