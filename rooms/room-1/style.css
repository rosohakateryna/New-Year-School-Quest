/* Основна колірна палітра в стилі смарагдово-золотого новорічного експреса */
:root {
--bg-emerald-dark: #06211e;
--bg-emerald-mid: #0c3b35;
--glass-bg: rgba(12, 46, 41, 0.78);
--glass-inner: rgba(6, 26, 23, 0.65);
--gold-primary: #f5d076;
--gold-bright: #ffe6a3;
--gold-dark: #b88928;
--champagne: #fdf6e3;
--emerald-glow: #2dd4bf;
--ruby-accent: #e11d48;
--text-main: #f8fafc;
--text-soft: #cbd5e1;
}

{
box-sizing: border-box;
margin: 0;
padding: 0;
user-select: none;
}

body {
background: radial-gradient(ellipse at top, #134e4a 0%, #06211e 60%, #031210 100%);
color: var(--text-main);
font-family: 'Montserrat', sans-serif;
min-height: 100vh;
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
overflow-x: hidden;
position: relative;
padding: 36px 16px 28px;
}

/* Розмиті декоративні світлові плями на фоні */
body::before, body::after {
content: '';
position: fixed;
border-radius: 50%;
filter: blur(90px);
z-index: 0;
pointer-events: none;
}

body::before {
width: 420px;
height: 420px;
background: rgba(245, 208, 118, 0.14);
top: -100px;
left: -80px;
}

body::after {
width: 480px;
height: 480px;
background: rgba(45, 212, 191, 0.12);
bottom: -120px;
right: -100px;
}

/* Полотно для анімації сніжинок і золотих іскор */
#snow-canvas {
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
pointer-events: none;
z-index: 1;
}

/* Верхні підвісні ялинкові прикраси */
.top-ornaments {
position: fixed;
top: 0;
left: 0;
width: 100%;
display: flex;
justify-content: space-between;
padding: 0 4%;
pointer-events: none;
z-index: 6;
}

.ornament-cluster {
display: flex;
gap: 18px;
align-items: flex-start;
}

.hanging-ball {
display: flex;
flex-direction: column;
align-items: center;
animation: gentleSway 3.5s ease-in-out infinite alternate;
transform-origin: top center;
}

.hanging-ball:nth-child(2) { animation-delay: 0.8s; }
.hanging-ball:nth-child(3) { animation-delay: 1.5s; }

.string {
width: 1.5px;
background: linear-gradient(to bottom, rgba(245, 208, 118, 0.2), var(--gold-primary));
}

.ball-sphere {
border-radius: 50%;
box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45), inset -4px -4px 10px rgba(0, 0, 0, 0.35), inset 3px 3px 8px rgba(255, 255, 255, 0.6);
}

@keyframes gentleSway {
0% { transform: rotate(-3deg); }
100% { transform: rotate(3deg); }
}

/* Головна картка квесту зі скляним ефектом */
.quest-card {
position: relative;
z-index: 5;
width: 100%;
max-width: 840px;
background: var(--glass-bg);
border: 1px solid rgba(245, 208, 118, 0.45);
border-radius: 28px;
box-shadow:
0 25px 60px rgba(0, 0, 0, 0.55),
0 0 0 6px rgba(245, 208, 118, 0.06),
inset 0 1px 1px rgba(255, 255, 255, 0.2);
padding: 32px 36px;
backdrop-filter: blur(18px);
transition: transform 0.3s ease;
}

.quest-card.shake {
animation: shakeAnim 0.45s ease-in-out;
}

@keyframes shakeAnim {
0%, 100% { transform: translateX(0); }
20% { transform: translateX(-8px); }
40% { transform: translateX(8px); }
60% { transform: translateX(-5px); }
80% { transform: translateX(5px); }
}

/* Верхня панель індикаторів (HUD) */
.hud-pills {
display: flex;
flex-wrap: wrap;
justify-content: space-between;
align-items: center;
gap: 12px;
margin-bottom: 22px;
}

.pill {
background: rgba(4, 20, 18, 0.7);
border: 1px solid rgba(245, 208, 118, 0.25);
border-radius: 50px;
padding: 8px 18px;
display: flex;
align-items: center;
gap: 8px;
font-size: 0.82rem;
font-weight: 600;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.pill-icon { font-size: 1rem; }
.pill-label { color: var(--text-soft); font-weight: 500; }
.pill-val-loc { color: var(--emerald-glow); }
.pill-val-charge { color: var(--gold-bright); }
.pill-val-timer { color: #fda4af; font-variant-numeric: tabular-nums; font-size: 0.92rem; }

/* Індикатор прогресу станцій */
.progress-track {
display: flex;
align-items: center;
justify-content: space-between;
gap: 8px;
margin-bottom: 26px;
padding: 0 4px;
}

.step-dot {
flex: 1;
height: 6px;
border-radius: 10px;
background: rgba(255, 255, 255, 0.12);
transition: all 0.4s ease;
}

.step-dot.active {
background: linear-gradient(90deg, var(--gold-dark), var(--gold-bright));
box-shadow: 0 0 12px rgba(245, 208, 118, 0.6);
}

.step-dot.done {
background: var(--emerald-glow);
}

/* Заголовки станції */
.level-header {
text-align: center;
margin-bottom: 18px;
}

.level-subtitle {
display: inline-block;
font-size: 0.75rem;
text-transform: uppercase;
letter-spacing: 0.14em;
color: var(--gold-primary);
margin-bottom: 6px;
font-weight: 700;
}

.level-title {
font-family: 'Cormorant Garamond', serif;
color: var(--champagne);
font-size: 1.85rem;
font-weight: 700;
line-height: 1.2;
text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.level-story {
color: var(--text-soft);
font-size: 0.96rem;
line-height: 1.65;
text-align: center;
max-width: 680px;
margin: 0 auto 22px;
}

.level-story strong {
color: var(--gold-bright);
font-weight: 600;
}

/* Сувій із текстом запитання */
.riddle-scroll {
background: linear-gradient(145deg, rgba(8, 33, 29, 0.9), rgba(14, 52, 46, 0.85));
border: 1px solid rgba(245, 208, 118, 0.35);
border-radius: 18px;
padding: 22px 26px;
margin-bottom: 24px;
position: relative;
box-shadow: inset 0 0 25px rgba(0, 0, 0, 0.35);
}

.riddle-scroll::before {
content: '❄';
position: absolute;
top: -12px;
left: 50%;
transform: translateX(-50%);
background: #0c3b35;
border: 1px solid rgba(245, 208, 118, 0.5);
color: var(--gold-primary);
width: 26px;
height: 26px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size: 0.8rem;
}

.riddle-text {
font-size: 0.95rem;
line-height: 1.65;
color: #f1f5f9;
}

.riddle-question {
margin-top: 14px;
padding-top: 12px;
border-top: 1px dashed rgba(245, 208, 118, 0.25);
color: var(--gold-bright);
font-weight: 700;
font-size: 1rem;
}

/* Сітка варіантів відповідей */
.options-grid {
display: grid;
grid-template-columns: repeat(2, 1fr);
gap: 14px;
margin-bottom: 22px;
}

@media (max-width: 650px) {
.options-grid { grid-template-columns: 1fr; }
.quest-card { padding: 22px 18px; }
.level-title { font-size: 1.5rem; }
}

.option-btn {
background: rgba(255, 255, 255, 0.05);
border: 1px solid rgba(245, 208, 118, 0.22);
border-radius: 16px;
padding: 14px 18px;
color: var(--text-main);
font-family: 'Montserrat', sans-serif;
font-size: 0.9rem;
font-weight: 500;
text-align: left;
cursor: pointer;
transition: all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
display: flex;
align-items: center;
gap: 14px;
line-height: 1.4;
}

.option-badge {
flex-shrink: 0;
width: 32px;
height: 32px;
border-radius: 50%;
background: rgba(245, 208, 118, 0.14);
border: 1px solid rgba(245, 208, 118, 0.45);
color: var(--gold-bright);
font-weight: 700;
font-size: 0.85rem;
display: flex;
align-items: center;
justify-content: center;
transition: all 0.25s ease;
}

.option-btn:hover:not(:disabled) {
background: rgba(245, 208, 118, 0.14);
border-color: var(--gold-primary);
transform: translateY(-2px);
box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.option-btn:hover:not(:disabled) .option-badge {
background: var(--gold-primary);
color: #06211e;
}

.option-btn:disabled {
cursor: not-allowed;
opacity: 0.65;
}

.option-btn.correct {
background: rgba(45, 212, 191, 0.2);
border-color: var(--emerald-glow);
box-shadow: 0 0 20px rgba(45, 212, 191, 0.25);
opacity: 1;
}

.option-btn.correct .option-badge {
background: var(--emerald-glow);
border-color: var(--emerald-glow);
color: #042f2e;
}

.option-btn.wrong {
background: rgba(225, 29, 72, 0.2);
border-color: var(--ruby-accent);
color: #fecdd3;
}

.option-btn.wrong .option-badge {
background: var(--ruby-accent);
border-color: var(--ruby-accent);
color: #fff;
}

/* Панель дій: підказка та звук */
.actions-bar {
display: flex;
flex-wrap: wrap;
justify-content: space-between;
align-items: center;
gap: 12px;
margin-bottom: 18px;
}

.hint-btn {
background: linear-gradient(135deg, rgba(245, 208, 118, 0.18), rgba(184, 137, 40, 0.18));
border: 1px solid rgba(245, 208, 118, 0.45);
color: var(--gold-bright);
padding: 10px 18px;
border-radius: 50px;
font-family: 'Montserrat', sans-serif;
font-size: 0.82rem;
font-weight: 600;
cursor: pointer;
transition: all 0.2s ease;
display: inline-flex;
align-items: center;
gap: 8px;
}

.hint-btn:hover:not(:disabled) {
background: rgba(245, 208, 118, 0.28);
transform: translateY(-1px);
}

.hint-btn:disabled {
opacity: 0.45;
cursor: not-allowed;
}

.sound-btn {
background: rgba(255, 255, 255, 0.06);
border: 1px solid rgba(255, 255, 255, 0.15);
color: var(--text-soft);
padding: 9px 16px;
border-radius: 50px;
font-family: 'Montserrat', sans-serif;
font-size: 0.8rem;
font-weight: 500;
cursor: pointer;
transition: 0.2s;
}

.sound-btn:hover {
color: #fff;
border-color: var(--gold-primary);
}

.hint-display {
display: none;
background: rgba(245, 208, 118, 0.12);
border-left: 3px solid var(--gold-primary);
border-radius: 12px;
padding: 14px 18px;
margin-bottom: 18px;
font-size: 0.88rem;
color: var(--champagne);
line-height: 1.55;
}

.hint-display.visible {
display: block;
animation: fadeIn 0.35s ease;
}

/* Нижній банер депеші */
.telegram-banner {
background: rgba(4, 18, 16, 0.75);
border: 1px solid rgba(245, 208, 118, 0.2);
border-radius: 14px;
padding: 12px 18px;
font-size: 0.85rem;
display: flex;
align-items: center;
gap: 12px;
}

.telegram-tag {
background: rgba(245, 208, 118, 0.18);
color: var(--gold-bright);
padding: 4px 10px;
border-radius: 8px;
font-weight: 700;
font-size: 0.75rem;
letter-spacing: 0.04em;
white-space: nowrap;
}

.telegram-text {
color: #a7f3d0;
font-weight: 500;
}

.telegram-text.error {
color: #fda4af;
}

/* Початковий та фінальний екрани */
.screen-overlay {
text-align: center;
padding: 16px 8px;
}

.ribbon-badge {
display: inline-flex;
align-items: center;
gap: 8px;
background: rgba(245, 208, 118, 0.15);
border: 1px solid rgba(245, 208, 118, 0.45);
color: var(--gold-bright);
font-size: 0.8rem;
font-weight: 700;
letter-spacing: 0.08em;
text-transform: uppercase;
padding: 7px 18px;
border-radius: 50px;
margin-bottom: 18px;
}

.hero-title {
font-family: 'Cormorant Garamond', serif;
font-size: 2.5rem;
font-weight: 700;
background: linear-gradient(135deg, #fff8e7 0%, #f5d076 50%, #d4af37 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
margin-bottom: 16px;
line-height: 1.15;
}

.hero-desc {
color: var(--text-soft);
font-size: 1rem;
line-height: 1.7;
max-width: 600px;
margin: 0 auto 28px;
}

.hero-desc strong {
color: var(--gold-bright);
}

.gold-action-btn {
background: linear-gradient(135deg, #f5d076 0%, #d4af37 100%);
color: #051c19;
border: none;
padding: 16px 36px;
font-size: 1rem;
font-weight: 800;
font-family: 'Montserrat', sans-serif;
letter-spacing: 0.04em;
border-radius: 50px;
cursor: pointer;
box-shadow: 0 10px 25px rgba(212, 175, 55, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.7);
transition: all 0.25s ease;
margin-bottom: 24px;
display: inline-flex;
align-items: center;
gap: 10px;
}

.gold-action-btn:hover {
transform: translateY(-2px) scale(1.02);
box-shadow: 0 14px 32px rgba(245, 208, 118, 0.5);
}

/* Золотий сертифікат у фіналі */
.golden-ticket {
background: linear-gradient(145deg, rgba(16, 56, 49, 0.9), rgba(7, 29, 25, 0.95));
border: 1.5px solid var(--gold-primary);
border-radius: 20px;
padding: 22px 26px;
max-width: 540px;
margin: 0 auto 26px;
text-align: left;
position: relative;
box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
}

.ticket-header {
text-align: center;
font-family: 'Cormorant Garamond', serif;
font-size: 1.35rem;
font-weight: 700;
color: var(--gold-bright);
border-bottom: 1px dashed rgba(245, 208, 118, 0.35);
padding-bottom: 10px;
margin-bottom: 14px;
}

.cert-row {
display: flex;
justify-content: space-between;
align-items: center;
padding: 8px 0;
font-size: 0.9rem;
border-bottom: 1px solid rgba(255, 255, 255, 0.06);
gap: 12px;
}

.cert-row:last-child {
border-bottom: none;
}

@keyframes fadeIn {
from { opacity: 0; transform: translateY(-5px); }
to { opacity: 1; transform: translateY(0); }
}
