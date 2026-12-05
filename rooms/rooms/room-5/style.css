:root {
  --bg: #070d19;
  --panel: rgba(14, 25, 46, 0.92);
  --card: #11213e;
  --card-hover: #19315c;
  --gold: #f5c451;
  --gold-hover: #ffd875;
  --green: #22c55e;
  --red: #ef4444;
  --text: #f8fafc;
  --muted: #9eb0cc;
  --border: rgba(245, 196, 81, 0.25);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Montserrat', sans-serif;
  background: radial-gradient(circle at top, #172d56 0%, var(--bg) 72%);
  color: var(--text);
  min-height: 100vh;
  overflow-x: hidden;
}

#snow-canvas {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.garland {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 14px;
  z-index: 20;
  background-image:
    radial-gradient(circle, #ff4d5e 4px, transparent 5px),
    radial-gradient(circle, #f5c451 4px, transparent 5px),
    radial-gradient(circle, #38d399 4px, transparent 5px),
    radial-gradient(circle, #60a5fa 4px, transparent 5px);
  background-size: 120px 14px;
  background-position: 0 0, 30px 2px, 60px 0, 90px 2px;
  animation: twinkle 1.8s infinite alternate;
  pointer-events: none;
}

@keyframes twinkle {
  0% { opacity: 0.65; }
  100% { opacity: 1; filter: drop-shadow(0 2px 10px rgba(245, 196, 81, 0.75)); }
}

.game-wrapper {
  max-width: 980px;
  margin: 0 auto;
  padding: 36px 16px 48px;
  position: relative;
  z-index: 2;
}

.hud {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 20px 24px;
  margin-bottom: 20px;
}

.room-tag {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--gold);
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.hud h1 {
  font-family: 'Cinzel', serif;
  font-size: clamp(1.35rem, 3vw, 1.9rem);
}

.hud-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.timer-box {
  background: rgba(245, 196, 81, 0.14);
  border: 1px solid var(--border);
  color: var(--gold);
  font-weight: 700;
  padding: 10px 16px;
  border-radius: 12px;
  font-size: 1rem;
}

.btn {
  border: none;
  border-radius: 12px;
  padding: 11px 18px;
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-gold {
  background: linear-gradient(135deg, var(--gold), #e0a326);
  color: #09101d;
}

.btn-gold:hover {
  background: linear-gradient(135deg, var(--gold-hover), #f2b738);
  transform: translateY(-2px);
}

.btn-outline {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border);
}

.btn-outline:hover {
  border-color: var(--gold);
  color: var(--gold);
}

.room-scene {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 28px;
}

.story-line {
  text-align: center;
  color: var(--muted);
  font-size: 0.98rem;
  margin-bottom: 24px;
  line-height: 1.55;
}

.objects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 26px;
}

.room-obj {
  background: var(--card);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  padding: 22px 16px;
  color: var(--text);
  font-family: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all 0.22s ease;
}

.room-obj:hover {
  background: var(--card-hover);
  border-color: var(--gold);
  transform: translateY(-4px);
}

.room-obj.solved {
  border-color: rgba(34, 197, 94, 0.5);
  background: rgba(34, 197, 94, 0.08);
}

.door-obj {
  border-color: rgba(245, 196, 81, 0.45);
}

.obj-icon {
  font-size: 2.5rem;
}

.obj-name {
  font-weight: 700;
  font-size: 1rem;
}

.obj-status {
  font-size: 0.78rem;
  color: var(--muted);
}

.room-obj.solved .obj-status {
  color: #86efac;
}

.bottom-panel {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.panel-box {
  background: rgba(8, 15, 29, 0.8);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px;
}

.panel-box h3 {
  font-size: 0.95rem;
  color: var(--gold);
  margin-bottom: 12px;
}

.inventory-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.inv-badge {
  background: rgba(245, 196, 81, 0.15);
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 6px 12px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
}

.empty-note {
  color: var(--muted);
  font-size: 0.85rem;
}

.clues-log {
  list-style: none;
  display: grid;
  gap: 6px;
  font-size: 0.88rem;
  color: var(--muted);
}

.clues-log li.found {
  color: #86efac;
  font-weight: 600;
}

/* Модальні вікна */
.modal {
  position: fixed;
  inset: 0;
  background: rgba(3, 6, 14, 0.82);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 100;
}

.modal.hidden {
  display: none;
}

.modal-card {
  position: relative;
  background: #0e1a30;
  border: 1px solid var(--gold);
  border-radius: 22px;
  padding: 32px 26px;
  max-width: 460px;
  width: 100%;
  text-align: center;
}

.close-x {
  position: absolute;
  top: 14px;
  right: 16px;
  background: transparent;
  border: none;
  color: var(--muted);
  font-size: 1.2rem;
  cursor: pointer;
}

.modal-icon {
  font-size: 3rem;
  margin-bottom: 10px;
}

.modal-card h2 {
  font-family: 'Cinzel', serif;
  color: var(--gold);
  margin-bottom: 12px;
  font-size: 1.45rem;
}

.modal-desc {
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 18px;
}

.modal-puzzle {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 12px;
}

.modal-puzzle input {
  background: #081020;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 11px 14px;
  color: var(--text);
  font-family: inherit;
  font-size: 0.95rem;
  outline: none;
  width: 65%;
}

.modal-puzzle input:focus {
  border-color: var(--gold);
}

.code-row {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 16px;
}

.code-digit {
  width: 56px;
  height: 64px;
  text-align: center;
  font-size: 1.7rem;
  font-weight: 700;
  background: #081020;
  border: 2px solid var(--border);
  border-radius: 12px;
  color: var(--gold);
  outline: none;
}

.code-digit:focus {
  border-color: var(--gold);
}

.modal-feedback {
  margin-top: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  min-height: 20px;
}

@media (max-width: 720px) {
  .objects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .bottom-panel {
    grid-template-columns: 1fr;
  }
}
