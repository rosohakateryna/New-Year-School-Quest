// Стан гри
const state = {
    lives: 3,
    timeLeft: 300, // 5 хвилин
    timerInterval: null,
    waveAnimId: null,
    waveInterval: null,
    mistakes: 0,
    fireworksIntensity: 0.03,
    // Стан міні-гри (хвиля)
    userFreq: 2,
    userAmp: 20,
    syncProgress: 0
};

const screen = document.getElementById('screen');
const livesEl = document.getElementById('lives');
const timerEl = document.getElementById('timer');
const logEl = document.getElementById('log-message');
const locationEl = document.getElementById('location-name');
const wrapper = document.querySelector('.terminal-wrapper');

// ==========================================
// ГЕНЕРАТОР НОВОРІЧНИХ ФЕЄРВЕРКІВ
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
// ЗАГАЛЬНА ЛОГІКА
// ==========================================
function clearMinigameTimers() {
    if (state.waveAnimId) {
        cancelAnimationFrame(state.waveAnimId);
        state.waveAnimId = null;
    }
    if (state.waveInterval) {
        clearInterval(state.waveInterval);
        state.waveInterval = null;
    }
}

function startTimer() {
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
        state.timeLeft--;
        updateTimerDisplay();
        if (state.timeLeft <= 0) {
            clearInterval(state.timerInterval);
            clearMinigameTimers();
            gameOver("Годинник пробив північ, а сигнал салюту так і не налаштували!");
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
    clearMinigameTimers();
    screen.innerHTML = `
        <div>
            <h1>🎄 НОВОРІЧНИЙ КВЕСТ ВЧИТЕЛІВ 2027 🎆</h1>
            <div class="story-box">
                <p><strong>ШАНОВНІ КОЛЕГИ, СВЯТО ПІД ЗАГРОЗОЮ!</strong></p><br>
                <p>Радіопередавач святкового салюту збився за 5 хвилин до півночі! Щоб запустити новорічний феєрверк та відкрити шлях далі, вам потрібно синхронізувати частоту та амплітуду сигналу на осцилографі.</p><br>
                <p style="color: var(--festive-gold);">✨ УМОВИ:</p>
                <ul style="margin-left: 20px; margin-top: 8px; color: #d0d7de;">
                    <li>Час на налаштування: <strong>5 хвилин</strong>.</li>
                    <li>Запас міцності: <strong>3 зірки (⭐⭐⭐)</strong>.</li>
                </ul>
            </div>
        </div>
        <button class="btn-primary" onclick="startGame()">НАЛАШТУВАТИ СИГНАЛ! 📡</button>
    `;
}

function startGame() {
    state.lives = 3;
    state.mistakes = 0;
    state.timeLeft = 300;
    state.fireworksIntensity = 0.02;
    updateLivesDisplay();
    updateTimerDisplay();
    startTimer();
    launchFirework();
    setLog("Радіомодуль активовано! Сумістіть хвилі.", "log-success");
    renderWaveSyncLevel();
}

function showHint(text) {
    const hintEl = document.getElementById('hint-text');
    if (hintEl && hintEl.style.display === 'none') {
        state.timeLeft = Math.max(10, state.timeLeft - 15);
        updateTimerDisplay();
        hintEl.textContent = "🎅 ПІДКАЗКА: " + text;
        hintEl.style.display = 'block';
        setLog("Підказку відкрито (-15 сек).", "log-error");
    }
}

// ==========================================
// СИНХРОНІЗАТОР ХВИЛІ (ОСЦИЛОГРАФ)
// ==========================================
function renderWaveSyncLevel() {
    clearMinigameTimers();
    locationEl.textContent = "📡 СИНХРОНІЗАЦІЯ РАДІОСИГНАЛУ";
    state.userFreq = 2;
    state.userAmp = 20;
    state.syncProgress = 0;

    const targetFreq = 6;
    const targetAmp = 48;

    screen.innerHTML = `
        <div>
            <h2>НАЛАШТУВАННЯ РАДІОСИГНАЛУ САЛЮТУ</h2>
            <div class="riddle-box">
                Сумістіть <strong>блакитну хвилю</strong> з <strong>золотою еталонною хвилею</strong> за допомогою повзунків <strong>Частоти</strong> та <strong>Амплітуди</strong>. Утримуйте точний збіг, доки шкала синхронізації не заповниться до <strong>100%</strong>!
            </div>
            <div class="minigame-box">
                <canvas id="wave-canvas" class="wave-canvas" width="780" height="150"></canvas>
                <div class="sliders-grid">
                    <div class="slider-control">
                        <label><span>Частота (Гц):</span> <strong id="freq-label" style="color:var(--ice-blue);">2</strong></label>
                        <input type="range" id="freq-slider" min="1" max="10" step="1" value="2">
                    </div>
                    <div class="slider-control">
                        <label><span>Амплітуда (мВ):</span> <strong id="amp-label" style="color:var(--ice-blue);">20</strong></label>
                        <input type="range" id="amp-slider" min="10" max="60" step="2" value="20">
                    </div>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
                    <span>СИНХРОНІЗАЦІЯ: <strong id="sync-val" style="color:var(--festive-gold);">0%</strong></span>
                    <span id="sync-status" style="color:#9fb0c9;">Налаштуйте параметри...</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill" id="sync-bar"></div>
                </div>
            </div>
        </div>
        <div>
            <button class="btn-hint" onclick="showHint('Виставте Частоту на 6, а Амплітуду на 48 і зачекайте 2–3 секунди.')">🎁 Підказка (-15 сек)</button>
            <p id="hint-text" style="color: var(--festive-gold); margin-top: 10px; font-size: 0.9rem; display: none;"></p>
        </div>
    `;

    const freqSlider = document.getElementById('freq-slider');
    const ampSlider = document.getElementById('amp-slider');
    const freqLabel = document.getElementById('freq-label');
    const ampLabel = document.getElementById('amp-label');

    freqSlider.addEventListener('input', () => {
        state.userFreq = Number(freqSlider.value);
        freqLabel.textContent = state.userFreq;
    });

    ampSlider.addEventListener('input', () => {
        state.userAmp = Number(ampSlider.value);
        ampLabel.textContent = state.userAmp;
    });

    const wCanvas = document.getElementById('wave-canvas');
    const wCtx = wCanvas.getContext('2d');
    let phase = 0;

    function drawWaves() {
        if (!document.getElementById('wave-canvas')) return;
        wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);

        // Сітка
        wCtx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        wCtx.lineWidth = 1;
        for (let x = 0; x < wCanvas.width; x += 40) {
            wCtx.beginPath();
            wCtx.moveTo(x, 0);
            wCtx.lineTo(x, wCanvas.height);
            wCtx.stroke();
        }
        wCtx.beginPath();
        wCtx.moveTo(0, wCanvas.height / 2);
        wCtx.lineTo(wCanvas.width, wCanvas.height / 2);
        wCtx.stroke();

        // Золота еталонна хвиля
        wCtx.strokeStyle = '#ffd700';
        wCtx.lineWidth = 3;
        wCtx.beginPath();
        for (let x = 0; x < wCanvas.width; x++) {
            const y = wCanvas.height / 2 + Math.sin((x * 0.015 * targetFreq) + phase) * targetAmp;
            if (x === 0) wCtx.moveTo(x, y);
            else wCtx.lineTo(x, y);
        }
        wCtx.stroke();

        // Блакитна хвиля гравця
        const isMatched = (state.userFreq === targetFreq && Math.abs(state.userAmp - targetAmp) <= 2);
        wCtx.strokeStyle = isMatched ? '#00e676' : '#40c4ff';
        wCtx.lineWidth = 3;
        wCtx.beginPath();
        for (let x = 0; x < wCanvas.width; x++) {
            const y = wCanvas.height / 2 + Math.sin((x * 0.015 * state.userFreq) + phase) * state.userAmp;
            if (x === 0) wCtx.moveTo(x, y);
            else wCtx.lineTo(x, y);
        }
        wCtx.stroke();

        phase += 0.08;
        state.waveAnimId = requestAnimationFrame(drawWaves);
    }
    drawWaves();

    state.waveInterval = setInterval(() => {
        const isMatched = (state.userFreq === targetFreq && Math.abs(state.userAmp - targetAmp) <= 2);
        const statusEl = document.getElementById('sync-status');
        const valEl = document.getElementById('sync-val');
        const barEl = document.getElementById('sync-bar');
        if (!statusEl || !valEl || !barEl) return;

        if (isMatched) {
            state.syncProgress = Math.min(100, state.syncProgress + 16);
            statusEl.textContent = "Сигнал зафіксовано! Утримуйте...";
            statusEl.style.color = "var(--festive-green)";
        } else {
            state.syncProgress = Math.max(0, state.syncProgress - 6);
            statusEl.textContent = "Хвилі не збігаються...";
            statusEl.style.color = "#9fb0c9";
        }

        valEl.textContent = `${state.syncProgress}%`;
        barEl.style.width = `${state.syncProgress}%`;

        if (state.syncProgress >= 100) {
            victory();
        }
    }, 300);
}

function gameOver(reason) {
    clearMinigameTimers();
    locationEl.textContent = "СВЯТО ВІДКЛАДАЄТЬСЯ";
    screen.innerHTML = `
        <div style="text-align: center; padding: 30px 0;">
            <h1 style="background: linear-gradient(90deg, #ff3355, #ff8a80); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">❄️ СПРОБА НЕ ВДАЛАСЯ ❄️</h1>
            <div class="story-box" style="border-color: var(--festive-red);">
                <p style="font-size: 1.2rem; margin-bottom: 15px;">${reason}</p>
                <p>Не засмучуйтеся! Спробуйте налаштувати сигнал ще раз!</p>
            </div>
            <button class="btn-primary" onclick="startGame()">СПРОБУВАТИ ЩЕ РАЗ 🎄</button>
        </div>
    `;
    setLog("Спробуйте ще раз — у вас точно вийде!", "log-error");
}

function victory() {
    clearInterval(state.timerInterval);
    clearMinigameTimers();
    locationEl.textContent = "🎆 З НОВИМ 2027 РОКОМ! 🎆";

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
                <p style="font-size: 1.15rem; margin-bottom: 15px;">Ви успішно синхронізували радіосигнал та запустили святковий феєрверк!</p>
                <p><strong>Ваш святковий результат:</strong></p>
                <p style="color: var(--festive-green); margin-top: 8px; font-weight: bold;">
                    Залишок часу: ${minsLeft} хв ${secsLeft} сек
                </p>
                <hr style="border-color: rgba(255,215,0,0.25); margin: 20px 0;">
                <p style="color: var(--ice-blue); font-size: 1.1rem;">
                    🎁 <strong>ВАШ СЕРТИФІКАТ НА ВІДПОЧИНОК ТА ПРЕМІЮ:</strong><br>
                    <span class="cipher-text">ПЕДАГОГІЧНА-ЕЛІТА-2027</span>
                </p>
            </div>
            <a href="../../room-3/index.html" class="btn-primary">До кімнати №3 →</a>
        </div>
    `;
    setLog("З Новим роком! Нехай у 2027 році будуть лише вдячні учні та високі зарплати!", "log-success");
}

createSnow();
renderIntro();
