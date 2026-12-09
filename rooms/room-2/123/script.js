// Стан гри
const state = {
    step: 0,
    lives: 3,
    timeLeft: 900, // 15 хвилин
    timerInterval: null,
    mistakes: 0,
    fireworksIntensity: 0.03 // Фонова частота салютів
};

// Елементи DOM
const screen = document.getElementById('screen');
const livesEl = document.getElementById('lives');
const timerEl = document.getElementById('timer');
const logEl = document.getElementById('log-message');
const locationEl = document.getElementById('location-name');
const wrapper = document.querySelector('.terminal-wrapper');

// ==========================================
// ГЕНЕРАТОР НОВОРІЧНИХ ФЕЄРВЕРКІВ (CANVAS)
// ==========================================
const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.012;
        this.gravity = 0.06;
    }

    update() {
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function launchFirework(customX, customY) {
    const x = customX || Math.random() * (canvas.width * 0.8) + canvas.width * 0.1;
    const y = customY || Math.random() * (canvas.height * 0.5) + canvas.height * 0.1;
    const colors = ['#ffd700', '#ff3355', '#00e676', '#40c4ff', '#ff80ab', '#ffffff'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 45; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < state.fireworksIntensity) {
        launchFirework();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }
    requestAnimationFrame(animateFireworks);
}
animateFireworks();

// ==========================================
// ПРЕДМЕТНІ ГОЛОВОЛОМКИ З ПАСТКАМИ
// ==========================================
const levels = [
    {
        location: "❄️ ЗАЛА №1: КРИЖАНИЙ ПОРТАЛ ФІЗИКИ",
        title: "РІВЕНЬ 1. ФІЗИКА: ЗАГАДКА НОВОРІЧНОГО ПУНШУ",
        story: "Для святкового фуршету підготували велику кришталеву чашу з прохолодним напоєм, у якій плаває величезна крижина. Але всередині крижини вмерзла <strong>сталева новорічна підкова</strong> (на щастя!).",
        riddle: `Датчик рівня рідини налаштований на перелив: якщо рівень підніметься хоч на міліметр — напій проллється на скатертину!<br><br>
                 Що станеться з рівнем рідини в чаші, коли вся крижина зі сталевою підковою всередині повністю розтане?<br>
                 <small style="color:#ff3355">*Обережно: закон Архімеда підготував тут пастку!</small>`,
        type: "options",
        options: [
            { text: "А) Рівень не зміниться (як зі звичайним льодом)", correct: false },
            { text: "Б) Рівень рідини ЗНИЗИТЬСЯ", correct: true },
            { text: "В) Рівень рідини ПІДНІМЕТЬСЯ і заллє стіл", correct: false },
            { text: "Г) Залежить від густини шампанського", correct: false }
        ],
        hint: "Поки сталева підкова вмерзла в лід, вона витісняє об'єм рідини, рівний її ВАЗІ. Коли лід розтане, підкова впаде на дно і витіснить лише свій ОБ'ЄМ (який у 7.8 разів менший)."
    },
    {
        location: "🧪 ЗАЛА №2: СНІГОВА ЛАБОРАТОРІЯ ХІМІЇ",
        title: "РІВЕНЬ 2. ХІМІЯ: КОЛЬОРОВІ ВОГНІ ЯЛИНКИ",
        story: "Щоб запалити хімічні бенгальські вогні, потрібен правильний реактив. Під ялинкою стоять 3 однакові скляні колби без етикеток, але ми знаємо, що в них: <strong>хлоридна кислота (HCl)</strong>, <strong>гідроксид натрію (NaOH)</strong> та <strong>чиста вода (H₂O)</strong>.",
        riddle: `У Діда Мороза в кишені знайшовся лише один індикатор — <strong>фенолфталеїн</strong>. Він капнув його в усі три колби, і колба №2 стала яскраво-малиновою.<br><br>
                 Як тепер, використовуючи <strong>лише ці три колби</strong>, безпомилково визначити, де кислота, а де вода?`,
        type: "options",
        options: [
            { text: "А) Без лакмусу чи метилоранжу це неможливо", correct: false },
            { text: "Б) Понюхати колби — кислота має різкий запах", correct: false },
            { text: "В) Відлити малиновий розчин (№2) у колби №1 та №3: де колір зникне — там кислота", correct: true },
            { text: "Г) Змішати колби №1 та №3 — піде білий дим", correct: false }
        ],
        hint: "Малиновий розчин (№2) — це луг із фенолфталеїном. При додаванні в кислоту відбудеться реакція нейтралізації, і розчин знебарвиться."
    },
    {
        location: "🍊 ЗАЛА №3: ЗИМОВИЙ САД БІОЛОГІЇ",
        title: "РІВЕНЬ 3. БІОЛОГІЯ: БОТАНІЧНИЙ ФЕЙС-КОНТРОЛЬ",
        story: "Святковий стіл охороняє робот-ботанік. Він пропускає на банкет лише кошик, у якому лежать <strong>ВИКЛЮЧНО СПРАВЖНІ ЯГОДИ</strong> (з точки зору наукової ботаніки, а не кулінарії).",
        riddle: `Оберіть єдиний правильний кошик, де <strong>ВСІ ТРИ плоди є справжніми ягодами</strong>:`,
        type: "options",
        options: [
            { text: "А) Полуниця, малина, чорниця", correct: false },
            { text: "Б) Вишня, смородина, виноград", correct: false },
            { text: "В) Помідор, банан, ківі", correct: true },
            { text: "Г) Ожина, суниця, аґрус", correct: false },
            { text: "Д) Мандарин, журавлина, обліпиха", correct: false }
        ],
        hint: "Полуниця — багатогорішок, малина — багатокістянка, вишня — кістянка, мандарин — гесперидій. А томат, банан та ківі — справжні ягоди!"
    },
    {
        location: "📜 ЗАЛА №4: МАШИНА ЧАСУ ІСТОРІЇ",
        title: "РІВЕНЬ 4. ІСТОРІЯ: ПОМИЛКА В ЛІТОПИСІ",
        story: "Снігуронька готувала історичний тост до Нового року, але в її картках закралася одна груба історична помилка (анахронізм). Знайдіть її, щоб відкрити скриню з подарунками!",
        riddle: `Яке з цих тверджень про історію Нового року є <strong>ХИБНИМ</strong>?`,
        type: "options",
        options: [
            { text: "А) У Давньому Римі рік починався 1 березня, тому грудень (December) буквально означає «десятий»", correct: false },
            { text: "Б) Юлій Цезар переніс початок року на 1 січня на честь дволикого бога Януса", correct: false },
            { text: "В) У Русі-Україні тривалий час Новий рік святкували 1 березня, а з XV ст. — 1 вересня", correct: false },
            { text: "Г) Богдан Хмельницький у 1654 році видав указ прикрашати ялинки в Чигирині та святкувати Новий рік 1 січня", correct: true },
            { text: "Д) Українська Центральна Рада у 1918 році запровадила григоріанський календар", correct: false }
        ],
        hint: "За часів Богдана Хмельницького Новий рік на українських землях відзначали 1 вересня, а новорічних ялинок тоді ще не ставили."
    },
    {
        location: "🧭 ЗАЛА №5: ПОЛЯРНИЙ ЕКСПРЕС ГЕОГРАФІЇ",
        title: "РІВЕНЬ 5. ГЕОГРАФІЯ: МАРШРУТ САНТИ",
        story: "Сани Санта-Клауса збилися з курсу в сніговій бурі. За бортовим журналом вдалося відновити останні три відрізки його шляху.",
        riddle: `Санта вилетів із точки А, пролетів:
                 1) <strong>10 км строго на Південь</strong>,
                 2) потім <strong>10 км строго на Схід</strong>,
                 3) потім <strong>10 км строго на Північ</strong> — і повернувся точно в точку А! Там він зустрів ведмедя.<br><br>
                 <strong>Де знаходиться точка А і якого кольору був ведмідь?</strong>`,
        type: "options",
        options: [
            { text: "А) Північний полюс, білий ведмідь", correct: true },
            { text: "Б) Південний полюс, білий ведмідь", correct: false },
            { text: "В) Карпати, бурий ведмідь", correct: false },
            { text: "Г) Острів Гренландія, білий ведмідь", correct: false }
        ],
        hint: "Єдина точка, з якої рух Південь -> Схід -> Північ повертає в старт, — це Північний полюс (на Південному ведмедів немає)."
    },
    {
        location: "🎭 ФІНАЛЬНА ЗАЛА: ЗОЛОТИЙ ФОНД ЛІТЕРАТУРИ",
        title: "ФІНАЛ. УКРАЇНСЬКА ЛІТЕРАТУРА: ХТО ЦЕ?",
        story: "Залишився останній замок на головній ялинці школи! Щоб запустити святковий салют, вгадайте відомого героя української класики за жартівливим сучасним описом.",
        riddle: `Вгадайте головного героя твору:<br>
                 <em>«Хлопець зі складним минулим вирішив почати нове життя, стати успішним фермером і чесно працювати. Але коли несправедлива система відібрала в нього землю й зруйнувала мрії, він повернувся на кримінальну стежку й очолив банду».</em><br><br>
                 Введіть ім'я або прізвище цього героя (одне слово):`,
        type: "input",
        answer: ["чіпка", "вареник", "варениченко"],
        hint: "Головний герой роману Панаса Мирного «Хіба ревуть воли, як ясла повні?»."
    }
];

// ==========================================
// СНІГОПАД
// ==========================================
function createSnow() {
    const container = document.getElementById('snow');
    const symbols = ['❄', '❅', '❆', '✨', '✦'];
    for (let i = 0; i < 45; i++) {
        const flake = document.createElement('div');
        flake.className = 'snowflake';
        flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.animationDuration = (Math.random() * 6 + 5) + 's';
        flake.style.animationDelay = (Math.random() * 5) + 's';
        flake.style.fontSize = (Math.random() * 14 + 10) + 'px';
        container.appendChild(flake);
    }
}

// ==========================================
// ЛОГІКА КВЕСТУ
// ==========================================
function startTimer() {
    state.timerInterval = setInterval(() => {
        state.timeLeft--;
        updateTimerDisplay();
        if (state.timeLeft <= 0) {
            clearInterval(state.timerInterval);
            gameOver("Годинник пробив північ, а ялинка так і не засвітилася!");
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(state.timeLeft / 60).toString().padStart(2, '0');
    const secs = (state.timeLeft % 60).toString().padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
}

function updateLivesDisplay() {
    const stars = '⭐'.repeat(state.lives);
    const percent = Math.round((state.lives / 3) * 100);
    livesEl.textContent = `${stars} (${percent}%)`;
}

function setLog(msg, type = '') {
    logEl.textContent = msg;
    logEl.className = type;
}

function renderIntro() {
    screen.innerHTML = `
        <div>
            <h1>🎄 НОВОРІЧНИЙ КВЕСТ ВЧИТЕЛІВ 2027 🎆</h1>
            <div class="story-box">
                <p><strong>ШАНОВНІ КОЛЕГИ, СВЯТО ПІД ЗАГРОЗОЮ!</strong></p><br>
                <p>Чарівний новорічний годинник зупинився за 15 хвилин до півночі! Щоб запалити головну ялинку, запустити феєрверки та відкрити доступ до святкового столу, вам потрібно пройти <strong>6 інтелектуальних випробувань</strong> зі шкільних предметів.</p><br>
                <p style="color: var(--festive-gold);">✨ ПРАВИЛА ГРИ:</p>
                <ul style="margin-left: 20px; margin-top: 8px; color: #d0d7de;">
                    <li>У вас є <strong>15 хвилин</strong> до бою курантів.</li>
                    <li>У вас є <strong>3 новорічні зірки (⭐⭐⭐)</strong>. Кожна помилка знімає 1 зірку та 60 секунд часу!</li>
                    <li>У кожному питанні є підступна пастка — радьтеся з колегами-предметниками!</li>
                </ul>
            </div>
        </div>
        <button class="btn-primary" onclick="startGame()">ЗАПАЛИТИ СВЯТО! 🎇</button>
    `;
}

function startGame() {
    state.step = 0;
    state.lives = 3;
    state.mistakes = 0;
    state.timeLeft = 900;
    state.fireworksIntensity = 0.02;
    updateLivesDisplay();
    startTimer();
    launchFirework();
    setLog("Святковий квест розпочато! Успіхів, колеги!", "log-success");
    renderLevel();
}

function renderLevel() {
    if (state.step >= levels.length) {
        victory();
        return;
    }

    const lvl = levels[state.step];
    locationEl.textContent = lvl.location;

    let interactionHTML = '';

    if (lvl.type === 'options') {
        interactionHTML = `<div class="options-grid">
            ${lvl.options.map((opt) => `
                <button class="btn-option" onclick="checkOption(${opt.correct})">${opt.text}</button>
            `).join('')}
        </div>`;
    } else if (lvl.type === 'input') {
        interactionHTML = `
            <div class="input-group">
                <input type="text" id="user-answer" placeholder="Введіть відповідь..." autocomplete="off" onkeypress="if(event.key==='Enter') checkInput()">
                <button class="btn-primary" onclick="checkInput()">ВІДПОВІСТИ ✨</button>
            </div>
        `;
    }

    screen.innerHTML = `
        <div>
            <h2>${lvl.title}</h2>
            <p style="margin-bottom: 15px; color: #b8c7dc;">${lvl.story}</p>
            <div class="riddle-box">${lvl.riddle}</div>
            ${interactionHTML}
        </div>
        <div>
            <button class="btn-hint" onclick="showHint()">🎁 Підказка від Діда Мороза (-30 сек)</button>
            <p id="hint-text" style="color: var(--festive-gold); margin-top: 10px; font-size: 0.9rem; display: none;"></p>
        </div>
    `;
}

function showHint() {
    const hintEl = document.getElementById('hint-text');
    if (hintEl.style.display === 'none') {
        state.timeLeft = Math.max(10, state.timeLeft - 30);
        updateTimerDisplay();
        hintEl.textContent = "🎅 ПІДКАЗКА: " + levels[state.step].hint;
        hintEl.style.display = 'block';
        setLog("Використано новорічну підказку (-30 сек).", "log-error");
    }
}

function handleMistake() {
    state.lives--;
    state.mistakes++;
    state.timeLeft = Math.max(0, state.timeLeft - 60);
    updateLivesDisplay();
    updateTimerDisplay();

    wrapper.classList.remove('shake');
    void wrapper.offsetWidth;
    wrapper.classList.add('shake');

    if (state.lives <= 0) {
        clearInterval(state.timerInterval);
        gameOver("Усі новорічні зірки згасли! Ви потрапили у всі пастки квесту.");
    } else {
        setLog(`ОЙ! Це була пастка! Втрачено зірку та 60 секунд. Залишилось зірок: ${state.lives}`, "log-error");
    }
}

function handleSuccess() {
    state.step++;
    // Запускаємо святковий залп салюту за правильну відповідь!
    launchFirework();
    setTimeout(launchFirework, 250);
    setLog("ЧУДОВО! Правильна відповідь! Запущено святковий салют!", "log-success");
    renderLevel();
}

function checkOption(isCorrect) {
    if (isCorrect) {
        handleSuccess();
    } else {
        handleMistake();
    }
}

function checkInput() {
    const input = document.getElementById('user-answer').value.trim().toLowerCase();
    const validAnswers = levels[state.step].answer.map(a => a.toLowerCase());
    
    if (validAnswers.includes(input)) {
        handleSuccess();
    } else {
        handleMistake();
    }
}

function gameOver(reason) {
    locationEl.textContent = "СВЯТО ВІДКЛАДАЄТЬСЯ";
    screen.innerHTML = `
        <div style="text-align: center; padding: 30px 0;">
            <h1 style="background: linear-gradient(90deg, #ff3355, #ff8a80); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">❄️ СПРОБА НЕ ВДАЛАСЯ ❄️</h1>
            <div class="story-box" style="border-color: var(--festive-red);">
                <p style="font-size: 1.2rem; margin-bottom: 15px;">${reason}</p>
                <p>Не засмучуйтеся! У новорічну ніч трапляються дива — спробуйте пройти квест ще раз!</p>
            </div>
            <button class="btn-primary" onclick="startGame()">СПРОБУВАТИ ЩЕ РАЗ 🎄</button>
        </div>
    `;
    setLog("Спробуйте ще раз — у вас точно вийде!", "log-error");
}

function victory() {
    clearInterval(state.timerInterval);
    locationEl.textContent = "🎆 З НОВИМ 2027 РОКОМ! 🎆";
    
    // Вмикаємо безперервне шоу феєрверків на весь екран!
    state.fireworksIntensity = 0.22;
    for (let i = 0; i < 6; i++) {
        setTimeout(launchFirework, i * 200);
    }

    const minsLeft = Math.floor(state.timeLeft / 60);
    const secsLeft = state.timeLeft % 60;

    screen.innerHTML = `
        <div style="text-align: center;">
            <h1>🎉 З НОВИМ РОКОМ, НАЙКРАЩІ ВЧИТЕЛІ! 🥂</h1>
            <div class="story-box" style="border-color: var(--festive-gold);">
                <p style="font-size: 1.15rem; margin-bottom: 15px;">Ви блискуче впоралися з усіма предметними головоломками, оминули всі пастки та запалили головну ялинку!</p>
                <p><strong>Ваш святковий результат:</strong></p>
                <p style="color: var(--festive-green); margin-top: 8px; font-weight: bold;">
                    Залишок часу: ${minsLeft} хв ${secsLeft} сек | Помилок: ${state.mistakes}
                </p>
                <hr style="border-color: rgba(255,215,0,0.25); margin: 20px 0;">
                <p style="color: var(--ice-blue); font-size: 1.1rem;">
                    🎁 <strong>ВАШ СЕРТИФІКАТ НА ВІДПОЧИНОК ТА ПРЕМІЮ:</strong><br>
                    <span class="cipher-text">ПЕДАГОГІЧНА-ЕЛІТА-2027</span>
                </p>
            </div>
            <a href="../../room-3/index.html" class="btn-primary">До кімнати №3 →</a>
            <button class="btn-primary" onclick="startGame()">ЗАПУСТИТИ КВЕСТ ЩЕ РАЗ 🎆</button>
        </div>
    `;
    setLog("З Новим роком! Нехай у 2027 році будуть лише вдячні учні та високі зарплати!", "log-success");
}

// Запуск при завантаженні
createSnow();
renderIntro();