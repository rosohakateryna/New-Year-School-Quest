
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

:root {
  --panel: rgba(15, 43, 39, .92);
  --panel2: rgba(21, 57, 49, .88);
  --gold: #e7bd70;
  --cream: #f4f0e5;
  --muted: #b9c9bd;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  color: var(--cream);
  font-family: Manrope, Arial, sans-serif;
  background:
    radial-gradient(ellipse at 50% -20%, #28564a 0, transparent 48%),
    linear-gradient(145deg, #071514, #102d28 55%, #071715);
  overflow-x: hidden;
}

.snow {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: .28;
  z-index: 0;
  background-image:
    radial-gradient(2px 2px at 20px 30px, white 99%, transparent),
    radial-gradient(1px 1px at 80px 90px, white 99%, transparent),
    radial-gradient(2px 2px at 150px 160px, white 99%, transparent);
  background-size: 210px 210px;
  animation: drift 18s linear infinite;
}

@keyframes drift {
  to {
    background-position: 0 210px;
  }
}

.topbar, .container, footer {
  position: relative;
  z-index: 1;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 22px max(5vw, 20px);
  border-bottom: 1px solid #ffffff18;
}

.brand {
  color: var(--gold);
  font-weight: 800;
  letter-spacing: 2px;
  font-size: 13px;
}

.progress-wrap {
  width: min(260px, 45vw);
  color: var(--muted);
  font-size: 11px;
  text-align: right;
}

.progress {
  height: 5px;
  background: #ffffff20;
  border-radius: 9px;
  margin-top: 8px;
  overflow: hidden;
}

.progress div {
  height: 100%;
  width: 0;
  background: var(--gold);
  transition: width .4s ease;
}

.container {
  width: min(1050px, 90vw);
  margin: 55px auto 70px;
}

.hero, .ending {
  max-width: 760px;
  margin: auto;
  text-align: center;
}

.eyebrow {
  color: var(--gold);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 3px;
  margin-bottom: 14px;
}

h1, h2 {
  font-family: 'Playfair Display', Georgia, serif;
}

h1 {
  font-size: clamp(42px, 7vw, 76px);
  line-height: 1.02;
  margin: 0 0 22px;
}

h1 span {
  color: var(--gold);
}

.lead {
  max-width: 650px;
  margin: 0 auto 30px;
  color: #d1ded4;
  line-height: 1.8;
  font-size: 16px;
}

.story-card {
  display: flex;
  gap: 20px;
  text-align: left;
  background: var(--panel);
  border: 1px solid #e7bd7040;
  padding: 23px;
  border-radius: 16px;
  margin: 30px 0 20px;
}

.story-icon {
  font-size: 35px;
}

.story-card h2 {
  font-size: 23px;
  margin: 0 0 8px;
  color: var(--gold);
}

.story-card p, .rules {
  color: var(--muted);
  line-height: 1.7;
  font-size: 13px;
  margin: 0;
}

.rules {
  text-align: left;
  background: #ffffff08;
  border-radius: 12px;
  padding: 18px 22px;
  margin-bottom: 27px;
}

.rules strong {
  color: var(--cream);
}

.rules ul {
  margin: 8px 0 0;
  padding-left: 20px;
}

.rules li {
  margin: 5px 0;
}

button {
  font: inherit;
  cursor: pointer;
  border: 0;
  transition: transform .15s, filter .15s;
}

button:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.primary {
  background: linear-gradient(135deg, #e9c77f, #c99b4e);
  color: #17231d;
  padding: 13px 22px;
  border-radius: 9px;
  font-weight: 800;
  box-shadow: 0 8px 24px #0003;
}

.secondary {
  background: #ffffff10;
  color: var(--gold);
  border: 1px solid #e7bd7060;
  padding: 10px 15px;
  border-radius: 9px;
  font-weight: 700;
}

.hidden {
  display: none !important;
}

.room-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;
}

.room-heading h2 {
  font-size: clamp(28px, 4vw, 42px);
  margin: 0;
}

.room-icon {
  font-size: 42px;
  background: #ffffff0c;
  border: 1px solid #ffffff18;
  border-radius: 15px;
  padding: 12px 17px;
}

.room-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(220px, .8fr);
  gap: 20px;
}

.puzzle-card, .side-card {
  background: var(--panel);
  border: 1px solid #ffffff20;
  border-radius: 16px;
  padding: 26px;
  box-shadow: 0 20px 60px #0002;
}

.puzzle-label {
  color: var(--gold);
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: 800;
  margin-bottom: 18px;
}

#puzzleContent {
  color: #e4eee5;
  line-height: 1.75;
  font-size: 14px;
}

#puzzleContent h3 {
  color: var(--gold);
  font-size: 18px;
  margin: 0 0 10px;
}

#puzzleContent ul, #puzzleContent ol {
  padding-left: 22px;
}

#puzzleContent li {
  margin: 7px 0;
}

.clue-box {
  background: #ffffff09;
  border-left: 3px solid var(--gold);
  padding: 13px 16px;
  margin: 15px 0;
  border-radius: 0 9px 9px 0;
}

.answer-area {
  margin-top: 26px;
  border-top: 1px solid #ffffff1c;
  padding-top: 20px;
}

.answer-area label {
  display: block;
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 9px;
}

.answer-row {
  display: flex;
  gap: 9px;
}

input {
  min-width: 0;
  flex: 1;
  background: #071b18;
  border: 1px solid #ffffff35;
  color: white;
  padding: 13px 14px;
  border-radius: 9px;
  font: inherit;
  outline: none;
}

input:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px #e7bd7020;
}

.feedback {
  min-height: 20px;
  font-size: 12px;
  margin: 9px 0 0;
  color: var(--muted);
}

.feedback.good {
  color: #8bd39e;
}

.feedback.bad {
  color: #ff9a8e;
}

.actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 12px;
  color: #91a99a;
  font-size: 11px;
}

.hint-box {
  margin-top: 14px;
  padding: 13px 15px;
  background: #d9b66a12;
  border: 1px solid #d9b66a55;
  color: #f0dba9;
  border-radius: 9px;
  font-size: 13px;
  line-height: 1.6;
}

.side-card {
  background: var(--panel2);
  align-self: start;
  text-align: center;
}

.side-icon {
  font-size: 31px;
}

.side-card h3 {
  font-family: 'Playfair Display', serif;
  color: var(--gold);
  font-size: 21px;
  margin: 12px 0;
}

.side-card p {
  color: #c2d0c5;
  font-size: 13px;
  line-height: 1.7;
}

.side-card .small {
  color: #8fa99a;
  font-size: 11px;
}

.seal {
  color: var(--gold);
  letter-spacing: 8px;
  margin: 20px 0;
}

.ending {
  padding: 45px 20px;
  background: var(--panel);
  border: 1px solid #e7bd7040;
  border-radius: 20px;
}

.ending-icon {
  font-size: 60px;
  margin-bottom: 15px;
}

.ending h2 {
  font-size: clamp(38px, 6vw, 58px);
  margin: 0 0 15px;
  color: var(--gold);
}

.ending p {
  color: #d1ded4;
  line-height: 1.8;
}

.final-note {
  margin: 25px auto;
  padding: 20px;
  max-width: 570px;
  border: 1px solid #e7bd7055;
  border-radius: 12px;
  color: #f0dba9;
  font-family: 'Playfair Display', serif;
  font-size: 18px;
}

.congrats {
  font-weight: 800;
}

footer {
  text-align: center;
  padding: 20px;
  border-top: 1px solid #ffffff15;
  color: #789184;
  font-size: 11px;
  letter-spacing: 1px;
}

@media (max-width: 720px) {
  .topbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .progress-wrap {
    width: 100%;
    text-align: left;
  }

  .container {
    margin: 35px auto 50px;
  }

  .room-layout {
    grid-template-columns: 1fr;
  }

  .puzzle-card, .side-card {
    padding: 20px;
  }

  .answer-row {
    flex-direction: column;
  }

  .answer-row button {
    width: 100%;
  }

  .room-heading {
    align-items: flex-start;
  }

  .room-icon {
    font-size: 30px;
    padding: 8px 12px;
  }
}
