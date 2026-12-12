* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: radial-gradient(circle at top, #173c36 0%, #0a1f1c 100%);
  color: #f4f1ea;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.room-card {
  width: 100%;
  max-width: 960px;
  background: linear-gradient(180deg, #102e29 0%, #0b221e 100%);
  border: 2px solid #c9a24b;
  border-radius: 24px;
  padding: 26px 30px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), inset 0 0 25px rgba(201, 162, 75, 0.12);
}

/* Шапка */
.status-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.pill {
  background: rgba(8, 25, 22, 0.85);
  border: 1px solid rgba(201, 162, 75, 0.45);
  border-radius: 999px;
  padding: 8px 18px;
  font-size: 0.92rem;
  font-weight: 600;
}

.accent {
  color: #f3c862;
}

.progress-segments {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  margin-bottom: 24px;
}

.seg {
  height: 6px;
  border-radius: 4px;
  background: #1d463f;
  transition: background 0.3s ease;
}

.seg.active {
  background: #22d3aa;
  box-shadow: 0 0 10px rgba(34, 211, 170, 0.6);
}

/* Заголовки */
.badge {
  display: inline-block;
  background: rgba(201, 162, 75, 0.14);
  border: 1px solid rgba(201, 162, 75, 0.5);
  color: #f3c862;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 6px 16px;
  border-radius: 999px;
  margin-bottom: 12px;
}

#game-screen, #win-screen {
  text-align: center;
}

h1 {
  font-family: Georgia, serif;
  font-size: 2.3rem;
  color: #f5d076;
  margin-bottom: 10px;
}

.subtitle {
  color: #cddbd7;
  max-width: 680px;
  margin: 0 auto 24px;
  line-height: 1.5;
}

/* Рабочая область: кроссворд + вопросы */
.workspace {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 24px;
  align-items: start;
  text-align: left;
  margin-bottom: 24px;
}

@media (max-width: 780px) {
  .workspace {
    grid-template-columns: 1fr;
  }
}

.crossword-box, .clues-box {
  background: rgba(8, 25, 22, 0.75);
  border: 1px solid rgba(201, 162, 75, 0.35);
  border-radius: 18px;
  padding: 18px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  gap: 4px;
  max-width: 390px;
  margin: 0 auto;
}

.cell-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
}

.cell-empty {
  aspect-ratio: 1 / 1;
}

.cell-num {
  position: absolute;
  top: 2px;
  left: 4px;
  font-size: 0.65rem;
  font-weight: 700;
  color: #9e7a2b;
  pointer-events: none;
}

.cell-input {
  width: 100%;
  height: 100%;
  text-align: center;
  font-size: 1.15rem;
  font-weight: 700;
  text-transform: uppercase;
  border: 2px solid #c9a24b;
  border-radius: 6px;
  background: #fdfaf2;
  color: #102e29;
  outline: none;
  transition: 0.2s;
}

.cell-input:focus {
  border-color: #22d3aa;
  box-shadow: 0 0 8px rgba(34, 211, 170, 0.6);
}

.cell-input.correct {
  background: #d1fae5;
  border-color: #10b981;
  color: #065f46;
}

.cell-input.wrong {
  background: #fee2e2;
  border-color: #ef4444;
  color: #991b1b;
}

.clues-box h3 {
  color: #f3c862;
  margin-bottom: 12px;
  font-size: 1.05rem;
}

.clues-list {
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.92rem;
  color: #e3ece9;
  margin-bottom: 16px;
}

.hints-panel {
  border-top: 1px dashed rgba(201, 162, 75, 0.35);
  padding-top: 14px;
}

.hint-output {
  margin-top: 8px;
  font-size: 0.85rem;
  color: #9ad1c5;
}

/* Кнопки */
.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-bottom: 20px;
}

.btn {
  border: none;
  border-radius: 999px;
  padding: 13px 26px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.2s ease;
}

.btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-gold {
  background: linear-gradient(90deg, #e5b84b 0%, #f7d983 100%);
  color: #16221e;
  box-shadow: 0 6px 20px rgba(243, 200, 98, 0.35);
}

.btn-secondary {
  background: #173d36;
  color: #e5efec;
  border: 1px solid rgba(201, 162, 75, 0.45);
  padding: 10px 18px;
  font-size: 0.88rem;
}

/* Сертификат победы */
.certificate {
  max-width: 560px;
  margin: 0 auto 24px;
  background: rgba(8, 25, 22, 0.85);
  border: 1px solid #c9a24b;
  border-radius: 16px;
  padding: 20px 24px;
  text-align: left;
}

.cert-title {
  text-align: center;
  color: #f3c862;
  font-weight: 700;
  letter-spacing: 1px;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid rgba(201, 162, 75, 0.3);
}

.cert-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  font-size: 0.95rem;
}

/* Депеша */
.dispatch {
  background: rgba(7, 21, 19, 0.9);
  border: 1px solid rgba(201, 162, 75, 0.35);
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.9rem;
  text-align: left;
}

.dispatch-tag {
  background: rgba(201, 162, 75, 0.18);
  color: #f3c862;
  font-weight: 700;
  font-size: 0.78rem;
  padding: 4px 10px;
  border-radius: 6px;
  white-space: nowrap;
}

.hidden {
  display: none !important;
}

.shake {
  animation: shake 0.35s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  75% { transform: translateX(6px); }
}