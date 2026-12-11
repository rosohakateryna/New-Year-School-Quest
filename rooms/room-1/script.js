// ==========================================
// СТАН ГРИ (10 ХВИЛИН ДО РІЗДВА, МАКС. 5 ПОМИЛОК)
// ==========================================
const INITIAL_TIME = 10 * 60; // 10 хвилин
const MAX_MISTAKES = 5;

const questLevels = [
    {
        location: "Лабораторія алхіміків",
        title: "Станція 1. Хімія: Таємниця бенгальського вогню",
        story: "На шкільному корпоративі вчителі вирішили запалити святкові бенгальські вогні. Але лаборант випадково переплутав реактиви і додав у суміш <strong>магній</strong>.",
        condition: "Як відомо, бенгальський вогонь дає сліпучо-білі іскри завдяки горінню порошку магнію або алюмінію. Вчитель хімії вирішив загасити іскру, зануривши палаючий бенгальський вогонь у склянку з холодною водою.",
        question: "Що станеться з вогнем, якщо опустити палаючий магній у воду?",
        warning: "*Обережно: шкільний курс хімії попереджає про активні метали!",
        options: [
            "Миттєво згасне із шипінням",
            "Спалахне ще яскравіше і виділить водень",
            "Вода забарвиться у святковий зелений колір",
            "Осяде на дно у вигляді золотого злитка"
        ],
        correctIndex: 1,
        hint: "Розпечений магній здатний відбирати кисень навіть у води (Mg + H₂O → MgO + H₂↑), тому водою його не загасити!",
        successMsg: "Блискуче! Вчитель хімії схвально киває і дістає пісок замість води.",
        errorMsg: "Ой! Вогонь лише розгорівся сильніше! Спробуйте інший варіант."
    },
    {
        location: "Архів часу",
        title: "Станція 2. Історія: Загадка зниклих днів",
        story: "У кабінеті історії знайшли старовинний настінний календар, у якому після <strong>4 жовтня</strong> одразу настало <strong>15 жовтня</strong>!",
        condition: "Учні подумали, що хтось вирвав 10 сторінок, але вчитель історії пояснив, що це справжній історичний факт, пов'язаний із реформою календаря, завдяки якій ми сьогодні точно знаємо дату Різдва та Нового року.",
        question: "Хто і в якому році запровадив цей календар, «вкравши» 10 днів?",
        warning: "*Підказка криється у назві нашого сучасного календаря.",
        options: [
            "Юлій Цезар у 45 році до н.е.",
            "Папа Римський Григорій XIII у 1582 році",
            "Богдан Хмельницький у 1648 році",
            "Ісаак Ньютон у 1700 році"
        ],
        correctIndex: 1,
        hint: "Наш сучасний календар називається Григоріанським на честь Папи Григорія XIII (1582 рік).",
        successMsg: "Точно в ціль! Історична справедливість та 10 днів відновлено!",
        errorMsg: "Хронологія трохи збилася! Перевірте іншу епоху."
    },
    {
        location: "Зимова оранжерея",
        title: "Станція 3. Біологія: Секрет вічної ялинки",
        story: "У актовій залі поставили розкішну живу ялинку, але завгосп забув її полити. Вчитель біології заспокоїв колег, сказавши, що хвойні дерева — справжні майстри виживання взимку.",
        condition: "Листяні дерева на зиму скидають листя, щоб не втрачати вологу, а ялинка залишається зеленою навіть у сильний мороз.",
        question: "Що допомагає хвої ялинки не замерзати і не пересихати взимку?",
        warning: "*Згадайте будову хвоїнки під мікроскопом.",
        options: [
            "Внутрішній підігрів коріння за рахунок бродіння",
            "Товста воскова кутикула та смола замість звичайного соку",
            "Ялинка впадає у сплячку і стає пластиковою",
            "Хвоїнки поглинають тепло від шкільних батарей"
        ],
        correctIndex: 1,
        hint: "Голки вкриті щільним восковим нальотом (кутикулою), а смола працює як природний антифриз.",
        successMsg: "Чудово! Наша ялинка сяє і пахне святом на всю школу!",
        errorMsg: "Не зовсім так! Згадайте про восковий захист голок."
    },
    {
        location: "Кабінет словесності",
        title: "Станція 4. Українська мова: Різдвяний правопис",
        story: "Напередодні свят вчителі вирішили підписати вітальні листівки для батьків та учнів, але виникла суперечка щодо сучасного правопису.",
        condition: "Згідно з чинним Українським правописом, деякі святкові слова отримали нові або варіантні форми написання, які часто трапляються на НМТ.",
        question: "Яке з цих різдвяно-святкових слів записано БЕЗ жодної помилки?",
        warning: "*Перевірте подвоєння, апостроф та велику літеру.",
        options: [
            "Святий вечір, кутя, Свят-вечір",
            "Святвечір, кутя, різдвяний",
            "Святвечір, куття, різдв'яний",
            "Святий Вечір, кутя, різдв’яний"
        ],
        correctIndex: 1,
        hint: "Слово «Святвечір» пишеться разом, «кутя» — з однією «т», а в слові «різдвяний» апостроф не ставиться (бо перед «в» стоїть приголосний «д»).",
        successMsg: "Бездоганна грамотність! Листівки підписано на 12 балів!",
        errorMsg: "Увага на орфограму! Перевірте апостроф та написання разом."
    },
    {
        location: "Шкільна обсерваторія",
        title: "Станція 5. Астрономія: Найяскравіша зірка",
        story: "Опівночі вчителі вийшли на шкільне подвір'я помилуватися зимовим небом. На південному сході над горизонтом яскраво мерехтіла блакитно-біла зірка.",
        condition: "Багато хто подумав, що це Полярна зірка або планета Венера, але вчитель фізики та астрономії нагадав, що саме ця зірка є найяскравішою на всьому нічному небі Землі.",
        question: "Як називається ця найяскравіша зірка зимового неба?",
        warning: "*Вона знаходиться у сузір'ї Великого Пса.",
        options: [
            "Бетельгейзе",
            "Сіріус",
            "Альтаїр",
            "Альдебаран"
        ],
        correctIndex: 1,
        hint: "Її назва походить від грецького слова «сяючий», а ще таке прізвище мав хрещений батько Гаррі Поттера.",
        successMsg: "Вірно! Сіріус освітлює шлях нашому Зимовому Експресу!",
        errorMsg: "Ця зірка трохи тьмяніша. Шукайте головну зірку Великого Пса!"
    },
    {
        location: "Кабінет директора",
        title: "Станція 6. Шкільна логіка: Останній дзвоник року",
        story: "Фінальна загадка перед відкриттям дверей у Кімнату №2! Директор школи підготував символічний подарунок для кожного вчителя.",
        condition: "На столі лежать 3 закриті коробки: «2026 рік», «2027 рік» та «Сюрприз». Написи на всіх трьох коробках ПЕРЕПЛУТАНІ (жоден напис не відповідає вмісту). Вам дозволено дістати лише ОДИН предмет з ОДНІЄЇ коробки, не зазираючи всередину.",
        question: "З якої коробки треба дістати предмет, щоб гарантовано визначити вміст усіх трьох?",
        warning: "*Класична олімпіадна задача на залізну логіку!",
        options: [
            "З коробки з написом «2026 рік»",
            "З коробки з написом «2027 рік»",
            "З коробки з написом «Сюрприз»",
            "Це неможливо зробити за одну спробу"
        ],
        correctIndex: 2,
        hint: "Оскільки всі написи брешуть, у коробці «Сюрприз» точно лежить або «2026», або «2027». Діставши звідти предмет, ви легко розплутаєте інші дві!",
        successMsg: "Геніально! Замок Кімнати №2 відчинено!",
        errorMsg: "Подумайте ще: кожен напис гарантовано неправдивий!"
    }
];

let currentLevel = 0;
let timeLeft = INITIAL_TIME;
let mistakes = 0;
let timerInterval = null;
let hintUsedInCurrentLevel = false;
let isProcessingAnswer = false;
let soundEnabled = true;

// ==========================================
// ЗВУКОВИЙ СИНТЕЗАТОР (TONE.JS)
// ==========================================
let synth = null;

function initAudio() {
    if (!synth && typeof Tone !== 'undefined') {
        synth = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: "sine" },
            envelope: { attack: 0.03, decay: 0.15, sustain: 0.25, release: 1.0 }
        }).toDestination();
        synth.volume.value = -8;
    }
}

function playSound(type) {
    if (!soundEnabled) return;
    try {
        initAudio();
        if (Tone.context.state !== 'running') {
            Tone.start();
        }
        const now = Tone.now();
        if (type === 'start') {
            synth.triggerAttackRelease(["C5", "E5", "G5", "B5"], "8n", now);
        } else if (type === 'correct') {
            synth.triggerAttackRelease("E5", "16n", now);
            synth.triggerAttackRelease("G#5", "16n", now + 0.1);
            synth.triggerAttackRelease("B5", "8n", now + 0.2);
        } else if (type === 'wrong') {
            synth.triggerAttackRelease("Eb3", "8n", now);
            synth.triggerAttackRelease("D3", "4n", now + 0.15);
        } else if (type === 'hint') {
            synth.triggerAttackRelease("A5", "16n", now);
            synth.triggerAttackRelease("E5", "16n", now + 0.1);
        } else if (type === 'win') {
            const notes = ["C5", "E5", "G5", "C6", "G5", "C6"];
            notes.forEach((n, i) => synth.triggerAttackRelease(n, "8n", now + i * 0.14));
        }
    } catch (e) {
        console.log("Audio fallback:", e);
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById('sound-toggle');
    btn.textContent = soundEnabled ? "🔔 Звук: Увімк." : "🔕 Звук: Вимк.";
    if (soundEnabled) playSound('hint');
}

// ==========================================
// ЛОГІКА ІГРОВОГО ПРОЦЕСУ
// ==========================================
function logConsole(text, isError = false) {
    const out = document.getElementById('console-output');
    out.textContent = text;
    out.className = isError ? 'telegram-text error' : 'telegram-text';
}

function updateProgressDots(activeIdx) {
    const dots = document.querySelectorAll('#progress-track .step-dot');
    dots.forEach((dot, idx) => {
        dot.className = 'step-dot';
        if (idx < activeIdx) dot.classList.add('done');
        else if (idx === activeIdx) dot.classList.add('active');
    });
}

function updateStatusUI() {
    const chargeEl = document.getElementById('ui-charge');
    const livesLeft = Math.max(0, MAX_MISTAKES - mistakes);
    const hearts = "❤️".repeat(livesLeft) + "🖤".repeat(mistakes);
    chargeEl.textContent = `${hearts} (${mistakes}/${MAX_MISTAKES})`;

    const mins = Math.floor(Math.max(0, timeLeft) / 60);
    const secs = Math.max(0, timeLeft) % 60;
    const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    document.getElementById('ui-timer').textContent = formattedTime;
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        updateStatusUI();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            finishGame(false);
        }
    }, 1000);
}

function startGame() {
    playSound('start');
    currentLevel = 0;
    timeLeft = INITIAL_TIME;
    mistakes = 0;
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('end-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    
    updateStatusUI();
    startTimer();
    loadLevel(currentLevel);
    logConsole("Експрес рушив! До Різдва 10 хвилин. Бережіть спроби (макс. 5 помилок)!");
}

function loadLevel(index) {
    const level = questLevels[index];
    hintUsedInCurrentLevel = false;
    isProcessingAnswer = false;

    updateProgressDots(index);

    document.getElementById('ui-location').textContent = level.location;
    document.getElementById('q-step-label').textContent = `СТАНЦІЯ ${index + 1} З ${questLevels.length}`;
    document.getElementById('q-title').textContent = level.title;
    document.getElementById('q-story').innerHTML = level.story;
    document.getElementById('q-condition').textContent = level.condition;
    document.getElementById('q-question').textContent = level.question;
    document.getElementById('q-warning').textContent = level.warning;

    const hintBox = document.getElementById('hint-box');
    hintBox.classList.remove('visible');
    hintBox.textContent = "";

    const hintBtn = document.getElementById('hint-btn');
    hintBtn.disabled = false;
    hintBtn.innerHTML = "🎁 Підказка Святого Миколая (-30 сек)";

    const container = document.getElementById('options-container');
    container.innerHTML = '';

    const letters = ['А', 'Б', 'В', 'Г'];

    level.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="option-badge">${letters[idx]}</span><span>${optText}</span>`;
        btn.onclick = () => checkAnswer(idx, btn);
        container.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btnElement) {
    if (isProcessingAnswer) return;
    const level = questLevels[currentLevel];

    if (selectedIndex === level.correctIndex) {
        isProcessingAnswer = true;
        playSound('correct');
        btnElement.classList.add('correct');
        
        const allBtns = document.querySelectorAll('.option-btn');
        allBtns.forEach(b => b.disabled = true);

        logConsole(level.successMsg, false);

        setTimeout(() => {
            currentLevel++;
            if (currentLevel < questLevels.length) {
                loadLevel(currentLevel);
            } else {
                clearInterval(timerInterval);
                finishGame(true);
            }
        }, 1400);

    } else {
        playSound('wrong');
        btnElement.classList.add('wrong');
        btnElement.disabled = true;

        const terminal = document.getElementById('terminal');
        terminal.classList.remove('shake');
        void terminal.offsetWidth;
        terminal.classList.add('shake');

        mistakes++;
        updateStatusUI();

        // Перевірка на 5 помилок -> скидання на початок
        if (mistakes >= MAX_MISTAKES) {
            isProcessingAnswer = true;
            const allBtns = document.querySelectorAll('.option-btn');
            allBtns.forEach(b => b.disabled = true);

            logConsole("💥 Ви зробили 5 помилок! Потяг повертається на стартову станцію...", true);

            setTimeout(() => {
                mistakes = 0;
                currentLevel = 0;
                updateStatusUI();
                loadLevel(0);
                logConsole("🔄 Маршрут розпочато спочатку! Спробуйте ще раз, у вас усе вийде!", true);
            }, 1800);
        } else {
            const left = MAX_MISTAKES - mistakes;
            logConsole(`${level.errorMsg} (Залишилось спроб: ${left})`, true);
        }
    }
}

function useHint() {
    if (hintUsedInCurrentLevel || isProcessingAnswer) return;
    playSound('hint');
    hintUsedInCurrentLevel = true;

    const level = questLevels[currentLevel];
    const hintBox = document.getElementById('hint-box');
    hintBox.innerHTML = `🎅 <strong>Порада Святого Миколая:</strong> ${level.hint}`;
    hintBox.classList.add('visible');

    const hintBtn = document.getElementById('hint-btn');
    hintBtn.disabled = true;
    hintBtn.textContent = "🎁 Підказку використано";

    timeLeft = Math.max(0, timeLeft - 30);
    updateStatusUI();
    logConsole("Святковий помічник шепнув підказку! (-30 сек до Різдва)", false);

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        finishGame(false);
    }
}

function finishGame(isWin) {
    updateProgressDots(questLevels.length);
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';
    document.getElementById('ui-location').textContent = "Портал у Кімнату №2";

    const mins = Math.floor(Math.max(0, timeLeft) / 60);
    const secs = Math.max(0, timeLeft) % 60;
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    document.getElementById('res-charge').textContent = `${mistakes} з ${MAX_MISTAKES}`;
    document.getElementById('res-time').textContent = timeStr;

    const nextRoomBtn = document.getElementById('next-room-btn');

    if (isWin) {
        playSound('win');
        nextRoomBtn.style.display = 'inline-flex';
        document.getElementById('end-badge').textContent = "🥂 Першу кімнату успішно пройдено!";
        document.getElementById('end-title').textContent = "Вітаємо! Шлях до Кімнати №2 відкрито!";
        document.getElementById('end-desc').textContent = "Ви встигли до Різдва та блискуче відповіли на всі запитання! Натискайте кнопку нижче, щоб перейти до наступного етапу квесту.";
        
        let rank = "Магістр різдвяних наук";
        if (mistakes === 0) rank = "Бездоганний знавець (0 помилок!)";
        else if (mistakes === 4) rank = "Майстер на межі ризику";
        document.getElementById('res-rank').textContent = rank;

        logConsole("Доступ до папки room-2 відкрито! Натисніть кнопку переходу!", false);
    } else {
        nextRoomBtn.style.display = 'none';
        document.getElementById('end-badge').textContent = "🕰️ Час до Різдва вичерпано!";
        document.getElementById('end-title').textContent = "Різдвяна зірка вже зійшла!";
        document.getElementById('end-desc').textContent = "10 хвилин пролетіли непомітно! Спробуйте пройти маршрут ще раз, щоб відкрити двері до другої кімнати.";
        document.getElementById('res-rank').textContent = "Мандрівник у часі";
        logConsole("Час вийшов! Натисніть «Пройти заново», щоб відкрити Кімнату №2.", true);
    }
}

function restartGame() {
    updateProgressDots(-1);
    startGame();
}

// ==========================================
// ЗОЛОТЕ КОНФЕТІ ТА СНІГОПАД НА CANVAS
// ==========================================
function initSnow() {
    const canvas = document.getElementById('snow-canvas');
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 75;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 3.5 + 1.2,
            speedY: Math.random() * 0.9 + 0.35,
            speedX: Math.random() * 0.5 - 0.25,
            isGold: Math.random() > 0.55,
            alpha: Math.random() * 0.65 + 0.25
        });
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            if (p.isGold) {
                ctx.fillStyle = '#ffe6a3';
                ctx.shadowColor = '#f5d076';
                ctx.shadowBlur = 8;
            } else {
                ctx.fillStyle = '#ffffff';
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            p.y += p.speedY;
            p.x += p.speedX;

            if (p.y > height) {
                p.y = -10;
                p.x = Math.random() * width;
            }
            if (p.x > width) p.x = 0;
            if (p.x < 0) p.x = width;
        });
        requestAnimationFrame(draw);
    }
    draw();
}

window.onload = () => {
    updateProgressDots(-1);
    initSnow();
};