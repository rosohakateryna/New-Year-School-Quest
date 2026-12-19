const FUNNY_PHRASES = [
    "📻 «Хто знову забув здати журнал?! Прийом, це педрада!»",
    "📻 «Увага: олівє закінчилось, але вчитель математики вже вирахував частку на людину.»",
    "📻 «Перешкоди в ефірі... здається, хтось гріє каву в мікрохвильовці на уроці.»",
    "📻 «Санта застряг у димарі й питає, чи буде виправлення двійки за чверть.»",
    "📻 «Радіостанція “Крейда-FM”: тримаємо хвилю, доки не задзвонить дзвінок.»"
];

const state = {
    qualityStars: 3,
    hintsUsed: 0,
    driftPenalties: 0,
    waveAnimId: null,
    waveInterval: null,
    phraseInterval: null,
    phraseIndex: 0,
    fireworksIntensity: 0.03,
    userFreq: 2,
    userAmp: 20,
    syncProgress: 0
};

const screen = document.getElementById('screen');
const livesEl = document.getElementById('lives');
const logEl = document.getElementById('log-message');
const locationEl = document.getElementById('location-name');
const lampEl = document.getElementById('signal-lamp');
const lampTextEl = document.getElementById('lamp-text');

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
    for (let i = 0; i < 45; i++) particles.push(new Particle(x, y, color));
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (Math.random() < state.fireworksIntensity) launchFirework();
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].alpha <= 0) particles.splice(i, 1);
    }
    requestAnimationFrame(animateFireworks);
}
animateFireworks();

function createSnow() {
    const container = document.getElementById('snow');
    const symbols = ['❄', '❅', '❆', '✨'];
    for (let i = 0; i < 40; i++) {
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

function clearTimers() {
    if (state.waveAnimId) cancelAnimationFrame(state.waveAnimId);
    if (state.waveInterval) clearInterval(state.waveInterval);
    if (state.phraseInterval) clearInterval(state.phraseInterval);
    state.waveAnimId = null;
    state.waveInterval = null;
    state.phraseInterval = null;
}

function updateQualityDisplay() {
    const score = state.hintsUsed + state.driftPenalties;
    state.qualityStars = score === 0 ? 3 : score <= 2 ? 2 : 1;
    const stars = '⭐'.repeat(state.qualityStars) + '☆'.repeat(3 - state.qualityStars);
    const labels = { 3: 'Чистий ефір', 2: 'З перешкодами', 1: 'На чесному слові' };
    livesEl.textContent = `${stars} (${labels[state.qualityStars]})`;
}

function setLamp(locked) {
    lampEl.classList.toggle('locked', locked);
    lampTextEl.textContent = locked ? 'ЗЕЛЕНА' : 'ПОШУК';
    lampTextEl.style.color = locked ? 'var(--festive-green)' : 'var(--festive-red)';
}

function setLog(msg, type = '') {
    logEl.textContent = msg;
    logEl.className = type;
}

function renderIntro() {
    clearTimers();
    setLamp(false);
    updateQualityDisplay();
    screen.innerHTML = `
        <div>
            <h1>📻 РАДІОСИГНАЛ САЛЮТУ 2027</h1>
            <div class="story-box">
                <p>Старий шкільний приймач ловить усе, крім сигналу святкового феєрверку.</p><br>
                <p>Обмеження за часом немає — крутіть частоту й амплітуду, поки лампочка не стане зеленою, а шкала не дійде до 100%.</p>
            </div>
        </div>
        <button class="btn-primary" onclick="startGame()">УВІМКНУТИ РАДІО 📡</button>
    `;
}

function startGame() {
    state.hintsUsed = 0;
    state.driftPenalties = 0;
    state.userFreq = 2;
    state.userAmp = 20;
    state.syncProgress = 0;
    state.phraseIndex = 0;
    updateQualityDisplay();
    setLamp(false);
    launchFirework();
    setLog("Ефір відкрито. Зірки показують чистоту налаштування.", "log-success");
    renderWaveSync();
}

function showHint(text) {
    const hintEl = document.getElementById('hint-text');
    if (hintEl && hintEl.style.display === 'none') {
        state.hintsUsed++;
        updateQualityDisplay();
        hintEl.textContent = "💡 Підказка: " + text;
        hintEl.style.display = 'block';
        setLog("Підказку використано — якість сигналу трохи впала.", "log-error");
    }
}

function renderWaveSync() {
    clearTimers();
    locationEl.textContent = "НАЛАШТУВАННЯ ХВИЛІ";

    const targetFreq = 6;
    const targetAmp = 48;
    let ticksWithoutMatch = 0;

    screen.innerHTML = `
        <div>
            <h2>СУМІСТІТЬ ХВИЛЮ САЛЮТУ</h2>
            <div class="riddle-box">
                Підтягніть <strong>блакитну хвилю</strong> під <strong>золоту</strong>. Коли хвилі збігаються, лампочка стає зеленою.
            </div>
            <div class="minigame-box">
                <div class="radio-static-quote" id="radio-phrase">${FUNNY_PHRASES[0]}</div>
                <canvas id="wave-canvas" class="wave-canvas" width="780" height="160"></canvas>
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
                <div style="display:flex; justify-content:space-between; font-size:0.88rem;">
                    <span>СИНХРОНІЗАЦІЯ: <strong id="sync-val" style="color:var(--festive-gold);">0%</strong></span>
                    <span id="sync-status" style="color:#b7a89a;">Шукаємо сигнал...</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill" id="sync-bar"></div>
                </div>
            </div>
        </div>
        <div>
            <button class="btn-hint" onclick="showHint('Частота = 6, Амплітуда = 48.')">💡 Підказка (-зірка якості)</button>
            <p id="hint-text" style="color: var(--festive-gold); margin-top: 10px; font-size: 0.9rem; display: none;"></p>
        </div>
    `;

    const freqSlider = document.getElementById('freq-slider');
    const ampSlider = document.getElementById('amp-slider');
    const freqLabel = document.getElementById('freq-label');
    const ampLabel = document.getElementById('amp-label');
    const phraseEl = document.getElementById('radio-phrase');

    freqSlider.addEventListener('input', () => {
        state.userFreq = Number(freqSlider.value);
        freqLabel.textContent = state.userFreq;
    });
    ampSlider.addEventListener('input', () => {
        state.userAmp = Number(ampSlider.value);
        ampLabel.textContent = state.userAmp;
    });

    state.phraseInterval = setInterval(() => {
        const matched = state.userFreq === targetFreq && Math.abs(state.userAmp - targetAmp) <= 2;
        if (!matched && phraseEl) {
            state.phraseIndex = (state.phraseIndex + 1) % FUNNY_PHRASES.length;
            phraseEl.textContent = FUNNY_PHRASES[state.phraseIndex];
        }
    }, 3600);

    const wCanvas = document.getElementById('wave-canvas');
    const wCtx = wCanvas.getContext('2d');
    let phase = 0;

    function drawWaves() {
        if (!document.getElementById('wave-canvas')) return;
        wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);

        wCtx.strokeStyle = 'rgba(255,255,255,0.08)';
        wCtx.beginPath();
        wCtx.moveTo(0, wCanvas.height / 2);
        wCtx.lineTo(wCanvas.width, wCanvas.height / 2);
        wCtx.stroke();

        wCtx.strokeStyle = '#ffd700';
        wCtx.lineWidth = 3;
        wCtx.beginPath();
        for (let x = 0; x < wCanvas.width; x++) {
            const y = wCanvas.height / 2 + Math.sin(x * 0.015 * targetFreq + phase) * targetAmp;
            x === 0 ? wCtx.moveTo(x, y) : wCtx.lineTo(x, y);
        }
        wCtx.stroke();

        const matched = state.userFreq === targetFreq && Math.abs(state.userAmp - targetAmp) <= 2;
        wCtx.strokeStyle = matched ? '#00e676' : '#40c4ff';
        wCtx.lineWidth = 3;
        wCtx.beginPath();
        for (let x = 0; x < wCanvas.width; x++) {
            const y = wCanvas.height / 2 + Math.sin(x * 0.015 * state.userFreq + phase) * state.userAmp;
            x === 0 ? wCtx.moveTo(x, y) : wCtx.lineTo(x, y);
        }
        wCtx.stroke();

        phase += 0.08;
        state.waveAnimId = requestAnimationFrame(drawWaves);
    }
    drawWaves();

    state.waveInterval = setInterval(() => {
        const matched = state.userFreq === targetFreq && Math.abs(state.userAmp - targetAmp) <= 2;
        setLamp(matched);

        const statusEl = document.getElementById('sync-status');
        const valEl = document.getElementById('sync-val');
        const barEl = document.getElementById('sync-bar');
        if (!statusEl || !valEl || !barEl) return;

        if (matched) {
            ticksWithoutMatch = 0;
            state.syncProgress = Math.min(100, state.syncProgress + 18);
            statusEl.textContent = "Лампочка зелена! Тримаємо хвилю...";
            statusEl.style.color = "var(--festive-green)";
            if (phraseEl) phraseEl.textContent = "📻 «Чистий сигнал! Готуємо залп салюту...»";
        } else {
            ticksWithoutMatch++;
            state.syncProgress = Math.max(0, state.syncProgress - 6);
            statusEl.textContent = "Хвилі ще не збігаються";
            statusEl.style.color = "#b7a89a";
            if (ticksWithoutMatch % 22 === 0 && state.driftPenalties < 3) {
                state.driftPenalties++;
                updateQualityDisplay();
            }
        }

        valEl.textContent = `${state.syncProgress}%`;
        barEl.style.width = `${state.syncProgress}%`;

        if (state.syncProgress >= 100) victory();
    }, 300);
}

function victory() {
    clearTimers();
    setLamp(true);
    locationEl.textContent = "ЕФІР ЗАФІКСОВАНО";
    state.fireworksIntensity = 0.22;
    for (let i = 0; i < 6; i++) setTimeout(launchFirework, i * 200);

    screen.innerHTML = `
        <div style="text-align: center;">
            <h1>📡 Сигнал спіймано!</h1>
            <div class="story-box">
                <p>Якість налаштування: <strong style="color:var(--festive-gold);">${'⭐'.repeat(state.qualityStars)}</strong></p>
                <div class="certificate-box">
                    СЕРТИФІКАТ НА ВІДПОЧИНОК №2027<br>
                    Дозволяється не перевіряти зошити до наступного понеділка.<br>
                    Кава — гаряча, дзвінок — для вас.
                </div>
            </div>
            <a href="../../room-3/index.html" class="btn-primary">До кімнати №3 →</a>
        </div>
    `;
    setLog("Сигнал спіймано! Салют у небі.", "log-success");
}

createSnow();
renderIntro();
