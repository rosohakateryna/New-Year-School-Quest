
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    background: #080b12;
    color: #fff;
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
}

.background-glow {
    position: fixed;
    width: 700px;
    height: 700px;
    background: #075b8c;
    filter: blur(200px);
    opacity: 0.13;
    top: -300px;
    left: 50%;
    transform: translateX(-50%);
    pointer-events: none;
}

#snow {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 10;
}

.snowflake {
    position: absolute;
    top: -20px;
    color: #b8eaff;
    animation: fall linear infinite;
}

@keyframes fall {
    to {
        transform: translateY(110vh);
    }
}

header {
    height: 75px;
    padding: 0 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #1b2635;
    background: rgba(8, 11, 18, 0.9);
    position: relative;
    z-index: 11;
}

.logo {
    font-family: 'Orbitron', sans-serif;
    font-size: 17px;
    font-weight: 800;
}

.logo span {
    color: #37c9ff;
}

.author {
    color: #55d7ff;
    font-family: 'Orbitron', sans-serif;
    font-size: 11px;
    letter-spacing: 2px;
    text-shadow: 0 0 12px #009dff;
}

.room-label {
    color: #8292a5;
    font-size: 11px;
    letter-spacing: 2px;
}

.hero {
    min-height: 650px;
    padding: 110px 20px 80px;
    text-align: center;
    position: relative;
}

.status {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 10px 17px;
    border: 1px solid #24465b;
    border-radius: 30px;
    color: #55d7ff;
    font-size: 10px;
    letter-spacing: 2px;
    margin-bottom: 35px;
}

.dot {
    width: 7px;
    height: 7px;
    background: #42ff9c;
    border-radius: 50%;
    box-shadow: 0 0 12px #42ff9c;
}

.subtitle {
    color: #7f95a9;
    font-size: 11px;
    letter-spacing: 5px;
    margin-bottom: 20px;
}

.hero h1 {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(45px, 9vw, 95px);
    line-height: 1.15;
    letter-spacing: -4px;
}

.hero h1 span {
    color: #37c9ff;
    text-shadow: 0 0 40px rgba(55, 201, 255, 0.45);
}

.description {
    max-width: 500px;
    margin: 25px auto 35px;
    color: #9baabd;
    line-height: 1.8;
    font-size: 14px;
}

.start-button {
    display: inline-block;
    padding: 16px 32px;
    background: #28bce9;
    color: #07111a;
    text-decoration: none;
    font-family: 'Orbitron', sans-serif;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
    border-radius: 4px;
    transition: 0.3s;
}

.start-button:hover {
    box-shadow: 0 0 30px #28bce9;
    transform: translateY(-3px);
}

.hero-info {
    display: flex;
    justify-content: center;
    gap: 80px;
    margin-top: 65px;
}

.hero-info div {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.hero-info strong {
    font-family: 'Orbitron', sans-serif;
    font-size: 25px;
    color: #42d3ff;
}

.hero-info span {
    font-size: 9px;
    letter-spacing: 2px;
    color: #8192a5;
}

.mission, .puzzles {
    padding: 80px 8%;
    max-width: 1250px;
    margin: auto;
}

.section-heading {
    margin-bottom: 35px;
}

.section-heading > span {
    color: #42cfff;
    font-size: 10px;
    letter-spacing: 3px;
}

.section-heading h2 {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(25px, 5vw, 40px);
    margin: 15px 0;
}

.section-heading h2 span {
    color: #38caff;
}

.section-heading p {
    color: #8b9bad;
    font-size: 13px;
    line-height: 1.7;
}

.story-card {
    display: flex;
    gap: 25px;
    padding: 30px;
    background: linear-gradient(120deg, #111e2c, #0b131f);
    border: 1px solid #253b50;
    border-radius: 8px;
}

.story-icon {
    font-size: 45px;
}

.small-label {
    color: #43ceff;
    font-size: 9px;
    letter-spacing: 2px;
}

.story-card h3 {
    margin: 12px 0;
    font-size: 22px;
}

.story-card p {
    color: #a1b0bf;
    line-height: 1.8;
    font-size: 13px;
}

blockquote {
    margin-top: 20px;
    padding: 17px;
    border-left: 3px solid #38caff;
    background: #122538;
    color: #d6e6f1;
    font-size: 13px;
    line-height: 1.8;
}

.puzzles {
    border-top: 1px solid #1b2939;
}

.puzzle-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.puzzle-card {
    background: #101a27;
    border: 1px solid #23394e;
    padding: 25px;
    border-radius: 8px;
    transition: 0.3s;
}

.puzzle-card:hover {
    transform: translateY(-7px);
    border-color: #35c9ff;
    box-shadow: 0 10px 35px rgba(0, 160, 255, 0.1);
}

.card-top {
    display: flex;
    justify-content: space-between;
    color: #45ceff;
    font-size: 11px;
    letter-spacing: 2px;
}

.card-top span:last-child {
    font-size: 22px;
}

.puzzle-card h3 {
    font-size: 18px;
    margin: 25px 0 15px;
}

.puzzle-card p {
    color: #9aabbb;
    font-size: 13px;
    line-height: 1.8;
    min-height: 90px;
}

.hint {
    margin-top: 20px;
    color: #42cfff;
    font-size: 9px;
    letter-spacing: 1px;
}

.terminal {
    max-width: 600px;
    margin: 50px auto 100px;
    border: 1px solid #246083;
    background: #0d1724;
    border-radius: 8px;
    box-shadow: 0 0 60px rgba(0, 150, 255, 0.1);
    overflow: hidden;
}

.terminal-header {
    padding: 16px 20px;
    background: #142638;
    display: flex;
    align-items: center;
    gap: 12px;
    font-family: 'Orbitron', sans-serif;
    font-size: 10px;
    letter-spacing: 2px;
    color: #49ceff;
}

.terminal-status {
    margin-left: auto;
    color: #ff6262;
}

.terminal-content {
    padding: 45px 25px;
    text-align: center;
}

.lock-icon {
    font-size: 50px;
    margin-bottom: 20px;
}

.terminal-content h2 {
    font-family: 'Orbitron', sans-serif;
    font-size: 25px;
}

.terminal-content h2 span {
    color: #ff5555;
}

.terminal-content p {
    color: #8e9fb0;
    font-size: 13px;
    margin: 20px auto;
    line-height: 1.7;
    max-width: 400px;
}

.terminal input {
    display: block;
    width: 190px;
    margin: 25px auto;
    padding: 17px;
    border: 1px solid #35caff;
    background: #07111d;
    color: #fff;
    text-align: center;
    font-family: 'Orbitron', sans-serif;
    font-size: 27px;
    letter-spacing: 12px;
    border-radius: 5px;
    outline: none;
}

.terminal button {
    background: #29bde9;
    border: none;
    padding: 16px 30px;
    font-family: 'Orbitron', sans-serif;
    font-weight: 800;
    font-size: 11px;
    border-radius: 4px;
    cursor: pointer;
    transition: 0.3s;
}

.terminal button:hover {
    box-shadow: 0 0 25px #29bde9;
}

.terminal button:disabled {
    opacity: 0.5;
    cursor: default;
}

#message {
    min-height: 25px;
    font-size: 13px;
}

#nextRoom {
    display: none;
    margin-top: 15px;
    padding: 16px;
    color: #07111a;
    background: #45e99a;
    text-decoration: none;
    border-radius: 4px;
    font-family: 'Orbitron', sans-serif;
    font-size: 11px;
    font-weight: bold;
}

.terminal-footer {
    padding: 13px;
    text-align: center;
    background: #142638;
    color: #69869d;
    font-size: 9px;
    letter-spacing: 2px;
}

footer {
    border-top: 1px solid #233448;
    padding: 35px 15px;
    text-align: center;
    background: #090e17;
}

.footer-logo {
    font-family: 'Orbitron', sans-serif;
    font-weight: bold;
    color: #45cfff;
    margin-bottom: 15px;
}

footer p {
    font-size: 11px;
    letter-spacing: 2px;
    color: #a4b4c4;
}

footer strong {
    color: #42cfff;
}

footer > span {
    display: block;
    color: #64788b;
    font-size: 9px;
    margin-top: 15px;
    letter-spacing: 2px;
}

@media (max-width: 750px) {
    header {
        padding: 0 15px;
    }

    .author {
        font-size: 8px;
        letter-spacing: 1px;
    }

    .room-label {
        font-size: 8px;
    }

    .puzzle-grid {
        grid-template-columns: 1fr;
    }

    .story-card {
        flex-direction: column;
    }

    .hero-info {
        gap: 35px;
    }

    .hero {
        padding-top: 80px;
    }

    .mission, .puzzles {
        padding: 55px 20px;
    }

    .terminal {
        margin: 30px 15px 70px;
    }
}

@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        scroll-behavior: auto !important;
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
