* {
  box-sizing: border-box;
}

body {
  background-color: #06141b;
  background-image:
    radial-gradient(circle at 15% 10%, rgba(16, 185, 129, 0.2), transparent 45%),
    radial-gradient(circle at 85% 15%, rgba(220, 38, 38, 0.16), transparent 45%),
    linear-gradient(180deg, #06141b 0%, #0b222e 100%);
  color: #f8fafc;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  margin: 0;
  padding: 18px;
  min-height: 100vh;
  overflow-x: hidden;
  transition: box-shadow 0.35s ease;
}

body.screen-frozen {
  box-shadow: inset 0 0 95px rgba(125, 211, 252, 0.4);
}

/* Снегопад */
.snow-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
}

.snow-layer span {
  position: absolute;
  top: -10%;
  color: rgba(224, 242, 254, 0.5);
  animation: snowfall linear infinite;
}

.snow-layer span:nth-child(1) { left: 5%; animation-duration: 11s; font-size: 14px; }
.snow-layer span:nth-child(2) { left: 15%; animation-duration: 14s; animation-delay: 2s; font-size: 18px; }
.snow-layer span:nth-child(3) { left: 27%; animation-duration: 10s; animation-delay: 4s; font-size: 13px; }
.snow-layer span:nth-child(4) { left: 38%; animation-duration: 15s; animation-delay: 1s; font-size: 17px; }
.snow-layer span:nth-child(5) { left: 50%; animation-duration: 12s; animation-delay: 5s; font-size: 15px; }
.snow-layer span:nth-child(6) { left: 62%; animation-duration: 13s; animation-delay: 3s; font-size: 19px; }
.snow-layer span:nth-child(7) { left: 73%; animation-duration: 11s; animation-delay: 6s; font-size: 14px; }
.snow-layer span:nth-child(8) { left: 83%; animation-duration: 14s; animation-delay: 1.5s; font-size: 16px; }
.snow-layer span:nth-child(9) { left: 91%; animation-duration: 12s; animation-delay: 4.5s; font-size: 15px; }
.snow-layer span:nth-child(10) { left: 96%; animation-duration: 15s; animation-delay: 2.5s; font-size: 13px; }

@keyframes snowfall {
  0% { transform: translateY(0) rotate(0deg); opacity: 0; }
  15% { opacity: 0.8; }
  85% { opacity: 0.8; }
  100% { transform: translateY(112vh) rotate(360deg); opacity: 0; }
}

/* Морозные трещины при ошибках */
#frost-overlay {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 9999;
}

.frost-group {
  opacity: 0;
  transition: opacity 0.2s ease-out;
}

.frost-group.visible {
  opacity: 1;
}

.ice-core {
  fill: rgba(224, 242, 254, 0.55);
  stroke: #ffffff;
  stroke-width: 2;
}

.ice-main {
  fill: none;
  stroke: rgba(224, 242, 254, 0.9);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ice-web {
  fill: none;
  stroke: rgba(186, 230, 253, 0.65);
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.ice-thin {
  fill: none;
  stroke: rgba(125, 211, 252, 0.55);
  stroke-width: 1.2;
  stroke-linecap: round;
}

/* Основная карточка */
.room {
  position: relative;
  z-index: 2;
  max-width: 740px;
  margin: 0 auto;
  background: rgba(11, 29, 38, 0.94);
  border: 1px solid rgba(251, 191, 36, 0.35);
  border-radius: 20px;
  padding: 20px 24px 24px 24px;
  box-shadow: 0 22px 55px rgba(0, 0, 0, 0.7), 0 0 30px rgba(16, 185, 129, 0.14);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.room.dmg-1 { border-color: rgba(125, 211, 252, 0.65); }
.room.dmg-2 { border-color: rgba(56, 189, 248, 0.9); box-shadow: 0 22px 55px rgba(0, 0, 0, 0.8), 0 0 35px rgba(56, 189, 248, 0.3); }
.room.dmg-3 { border-color: #7dd3fc; box-shadow: 0 22px 55px rgba(0, 0, 0, 0.85), 0 0 45px rgba(125, 211, 252, 0.5); }

@keyframes terminal-shake {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  20% { transform: translate(-6px, 2px) rotate(-0.5deg); }
  40% { transform: translate(6px, -2px) rotate(0.5deg); }
  60% { transform: translate(-4px, -1px) rotate(-0.3deg); }
  80% { transform: translate(4px, 1px) rotate(0.3deg); }
}

.room.shake {
  animation: terminal-shake 0.35s ease-in-out;
}

/* Новогодняя гирлянда */
.garland {
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-bottom: 14px;
  padding-bottom: 8px;
  border-bottom: 1px dashed rgba(251, 191, 36, 0.25);
}

.bulb {
  width: 12px;
  height: 16px;
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  animation: glow 1.6s infinite alternate;
}

.bulb.red { background: #ef4444; box-shadow: 0 0 12px #ef4444; animation-delay: 0s; }
.bulb.gold { background: #fbbf24; box-shadow: 0 0 12px #fbbf24; animation-delay: 0.4s; }
.bulb.green { background: #10b981; box-shadow: 0 0 12px #10b981; animation-delay: 0.8s; }
.bulb.blue { background: #38bdf8; box-shadow: 0 0 12px #38bdf8; animation-delay: 1.2s; }

@keyframes glow {
  0% { opacity: 0.45; transform: scale(0.92); }
  100% { opacity: 1; transform: scale(1.08); }
}

.terminal-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.status-badge {
  background: linear-gradient(90deg, rgba(220, 38, 38, 0.22), rgba(16, 185, 129, 0.22));
  border: 1px solid rgba(251, 191, 36, 0.45);
  color: #fde68a;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.6px;
  padding: 5px 12px;
  border-radius: 999px;
}

.room-num {
  color: #6ee7b7;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 1px;
  margin: 0;
}

h1 {
  color: #ffffff;
  font-size: 25px;
  margin: 0 0 12px 0;
  text-shadow: 0 2px 14px rgba(251, 191, 36, 0.25);
}

.intro-text {
  line-height: 1.6;
  color: #e2e8f0;
  margin: 0 0 18px 0;
  font-size: 15px;
}

/* Вкладки досье */
.dossier-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}

.tab-btn {
  background: #081c26;
  color: #cbd5e1;
  border: 1px solid rgba(148, 163, 184, 0.28);
  border-radius: 10px;
  padding: 10px 6px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  border-color: #fbbf24;
  color: #ffffff;
}

.tab-btn.active {
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.25), rgba(217, 119, 6, 0.25));
  border-color: #fbbf24;
  color: #fef3c7;
  box-shadow: 0 0 14px rgba(251, 191, 36, 0.22);
}

.tab-panel {
  display: none;
  background: #071821;
  border: 1px solid rgba(251, 191, 36, 0.25);
  border-radius: 14px;
  padding: 18px;
  margin-bottom: 20px;
}

.tab-panel.active {
  display: block;
}

.case-header {
  color: #fbbf24;
  font-weight: 700;
  font-size: 15.5px;
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(251, 191, 36, 0.2);
}

.case-desc {
  margin: 0 0 14px 0;
  line-height: 1.55;
  color: #e2e8f0;
  font-size: 14.5px;
}

/* Досье 1: Чат */
.chat-log {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.chat-msg {
  background: #0d2532;
  border-left: 3px solid #38bdf8;
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  font-size: 13.5px;
  line-height: 1.45;
}

.chat-msg.suspect {
  background: rgba(220, 38, 38, 0.14);
  border-left-color: #f87171;
}

.cam-tag {
  color: #7dd3fc;
  font-weight: 700;
}

.suspect .cam-tag {
  color: #fca5a5;
}

/* Досье 2: Таймлайн */
.timeline-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.timeline-list li {
  background: #0d2532;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13.5px;
  line-height: 1.45;
}

.timeline-list li.highlight-item {
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(52, 211, 153, 0.45);
}

.time-badge {
  display: inline-block;
  background: #06141b;
  color: #fbbf24;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 5px;
  margin-right: 6px;
}

/* Досье 3: Шпаргалка */
.cheat-sheet {
  margin: 0 0 12px 0;
  padding: 14px 16px;
  background: #fefce8;
  color: #1e293b;
  border-left: 5px solid #dc2626;
  border-radius: 6px;
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 15.5px;
  line-height: 1.5;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

.case-hint-sub {
  margin: 0;
  font-size: 13px;
  color: #94a3b8;
}

/* Досье 4: Конфеты */
.candy-box {
  background: #0d2532;
  border: 1px dashed #fbbf24;
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14.5px;
}

.candy-question {
  margin-top: 4px;
  color: #6ee7b7;
  font-weight: 700;
}

/* Блок ввода кода */
#lock {
  background: #071821;
  border: 1px solid rgba(16, 185, 129, 0.4);
  border-radius: 14px;
  padding: 16px;
}

.lock-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.lock-header label {
  font-size: 13px;
  font-weight: 700;
  color: #6ee7b7;
  letter-spacing: 0.6px;
}

#attempts-info {
  font-size: 12px;
  color: #fde68a;
}

#answer {
  width: 100%;
  padding: 13px;
  font-size: 22px;
  font-weight: 700;
  background: #040e14;
  color: #ffffff;
  border: 2px solid rgba(251, 191, 36, 0.4);
  border-radius: 10px;
  margin-bottom: 12px;
  text-align: center;
  letter-spacing: 6px;
  outline: none;
  transition: border-color 0.2s;
}

#answer:focus {
  border-color: #10b981;
}

.btn {
  width: 100%;
  padding: 14px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 1px;
  background: linear-gradient(135deg, #dc2626, #059669);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
}

.btn:hover {
  opacity: 0.93;
}

.btn:active {
  transform: scale(0.99);
}

#message {
  color: #7dd3fc;
  font-weight: 600;
  text-align: center;
  margin: 14px 0 0 0;
  min-height: 22px;
}

#hint {
  background: rgba(251, 191, 36, 0.16);
  border: 1px solid #fbbf24;
  color: #fef3c7;
  padding: 14px;
  border-radius: 12px;
  margin-top: 14px;
  line-height: 1.55;
  font-size: 14px;
}

@media (max-width: 560px) {
  .room {
    padding: 16px;
  }
  .dossier-tabs {
    grid-template-columns: repeat(2, 1fr);
  }
  h1 {
    font-size: 21px;
  }
}
