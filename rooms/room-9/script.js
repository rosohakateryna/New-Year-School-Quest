// Генерація сніжинок
const snowflakesContainer = document.getElementById('snowflakes');
for (let i = 0; i < 28; i++) {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.innerHTML = '❄';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = (Math.random() * 3 + 4) + 's, ' + (Math.random() * 2 + 2) + 's';
    snowflake.style.animationDelay = (Math.random() * 5) + 's, ' + (Math.random() * 5) + 's';
    snowflake.style.opacity = Math.random() * 0.65 + 0.3;
    snowflakesContainer.appendChild(snowflake);
}

const subjects = document.querySelectorAll('.subject');
const dropzones = document.querySelectorAll('.slot-dropzone');
const pool = document.getElementById('pool');
const checkBtn = document.getElementById('checkBtn');
const nextBtn = document.getElementById('nextBtn');
const errorMsg = document.getElementById('errorMessage');
const holidaySlot = document.getElementById('holidaySlot');
const vicePrincipalNotice = document.getElementById('vicePrincipalNotice');

let isGameWon = false;
let draggedItem = null;
let selectedSubject = null;

// Допоміжна функція переміщення картки в зону
function placeSubjectInZone(subject, targetZone) {
    if (!subject || !targetZone || isGameWon) return;

    if (targetZone.classList.contains('slot-dropzone')) {
        // Якщо слот вже зайнятий — міняємо місцями або повертаємо в пул
        if (targetZone.children.length > 0 && targetZone.children[0] !== subject) {
            const existing = targetZone.children[0];
            const originParent = subject.parentElement;
            if (originParent && originParent.classList.contains('slot-dropzone')) {
                originParent.appendChild(existing);
            } else {
                pool.appendChild(existing);
            }
        }
        targetZone.appendChild(subject);
    } else if (targetZone === pool) {
        pool.appendChild(subject);
    }
}

// 1. Десктопний Drag and Drop (мишка)
subjects.forEach(subject => {
    subject.addEventListener('dragstart', function () {
        if (isGameWon) return;
        draggedItem = this;
        setTimeout(() => this.style.opacity = '0.45', 0);
    });

    subject.addEventListener('dragend', function () {
        this.style.opacity = '1';
        draggedItem = null;
    });
});

const allZones = [...dropzones, pool];
allZones.forEach(zone => {
    zone.addEventListener('dragover', e => {
        if (isGameWon) return;
        e.preventDefault();
        zone.classList.add('drag-over');
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('drag-over');
    });

    zone.addEventListener('drop', function (e) {
        if (isGameWon) return;
        e.preventDefault();
        this.classList.remove('drag-over');
        if (draggedItem) {
            placeSubjectInZone(draggedItem, this);
        }
    });
});

// 2. Мобільний Touch Drag and Drop (палець на телефоні) + підтримка кліку
let touchGhost = null;
let touchStartX = 0;
let touchStartY = 0;
let isTouchDragging = false;

subjects.forEach(subject => {
    subject.addEventListener('touchstart', function (e) {
        if (isGameWon) return;
        const touch = e.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        isTouchDragging = false;
        draggedItem = this;
    }, { passive: true });

    subject.addEventListener('touchmove', function (e) {
        if (isGameWon || !draggedItem) return;
        const touch = e.touches[0];
        const dx = Math.abs(touch.clientX - touchStartX);
        const dy = Math.abs(touch.clientY - touchStartY);

        if (dx > 8 || dy > 8) {
            isTouchDragging = true;
        }

        if (isTouchDragging) {
            e.preventDefault();

            if (!touchGhost) {
                touchGhost = draggedItem.cloneNode(true);
                touchGhost.style.position = 'fixed';
                touchGhost.style.pointerEvents = 'none';
                touchGhost.style.zIndex = '9999';
                touchGhost.style.opacity = '0.92';
                touchGhost.style.transform = 'scale(1.08)';
                touchGhost.style.width = draggedItem.offsetWidth + 'px';
                document.body.appendChild(touchGhost);
                draggedItem.style.opacity = '0.35';
            }

            touchGhost.style.left = (touch.clientX - touchGhost.offsetWidth / 2) + 'px';
            touchGhost.style.top = (touch.clientY - touchGhost.offsetHeight / 2) + 'px';

            allZones.forEach(z => z.classList.remove('drag-over'));
            const elemBelow = document.elementFromPoint(touch.clientX, touch.clientY);
            if (elemBelow) {
                const targetZone = elemBelow.closest('.slot-dropzone') || elemBelow.closest('#pool');
                if (targetZone) {
                    targetZone.classList.add('drag-over');
                }
            }
        }
    }, { passive: false });

    subject.addEventListener('touchend', function (e) {
        if (isGameWon) return;
        if (isTouchDragging && draggedItem) {
            const touch = e.changedTouches[0];
            if (touchGhost) {
                touchGhost.remove();
                touchGhost = null;
            }
            draggedItem.style.opacity = '1';
            allZones.forEach(z => z.classList.remove('drag-over'));

            const elemBelow = document.elementFromPoint(touch.clientX, touch.clientY);
            if (elemBelow) {
                const targetZone = elemBelow.closest('.slot-dropzone') || elemBelow.closest('#pool');
                if (targetZone) {
                    placeSubjectInZone(draggedItem, targetZone);
                }
            }
            draggedItem = null;
            isTouchDragging = false;
        }
    });

    // Запасний варіант: вибір по кліку / тапу
    subject.addEventListener('click', function (e) {
        if (isGameWon) return;
        e.stopPropagation();

        if (selectedSubject === this) {
            this.classList.remove('selected-tap');
            selectedSubject = null;
            return;
        }

        if (selectedSubject) {
            selectedSubject.classList.remove('selected-tap');
        }
        selectedSubject = this;
        this.classList.add('selected-tap');
    });
});

dropzones.forEach(zone => {
    zone.addEventListener('click', function () {
        if (isGameWon || !selectedSubject) return;
        placeSubjectInZone(selectedSubject, this);
        selectedSubject.classList.remove('selected-tap');
        selectedSubject = null;
    });
});

pool.addEventListener('click', function () {
    if (isGameWon || !selectedSubject) return;
    placeSubjectInZone(selectedSubject, pool);
    selectedSubject.classList.remove('selected-tap');
    selectedSubject = null;
});

// Правильний порядок: 1-Музика, 2-Фізкультура, 3-Історія, 4-Математика, 5-Укр. мова, 6-Малювання
const correctOrder = {
    '1': 'music',
    '2': 'pe',
    '3': 'history',
    '4': 'math',
    '5': 'ukrainian',
    '6': 'art'
};

// 4 жарти на неправильний розклад
const wrongJokes = [
    "🚨 Обережно! За таким розкладом 5-Б випадково викличе дух Ньютона замість Діда Мороза! Перевірте підказки ще раз.",
    "❄️ Ой-йой! Якщо поставити уроки так, канікули почнуться аж у червні. Спробуйте переставити предмети!",
    "🐱 Кіт Мурзик глянув у журнал і схопився за валер'янку — щось тут не сходиться! Перечитайте підказки уважніше.",
    "🔔 Дзвінок продзвенів не туди! Учні вже пішли на фізкультуру з фарбами та циркулями. Виправте розклад!"
];
let lastJokeIndex = -1;

function showError(text) {
    errorMsg.style.display = 'none';
    void errorMsg.offsetWidth; // перезапуск анімації тряски
    errorMsg.textContent = text;
    errorMsg.style.display = 'block';
}

// Перевірка розкладу
checkBtn.addEventListener('click', () => {
    let isWin = true;
    let filledSlots = 0;

    dropzones.forEach(zone => {
        const slotNumber = zone.getAttribute('data-slot');
        if (zone.children.length > 0) {
            filledSlots++;
            const subjectId = zone.children[0].getAttribute('data-id');
            if (correctOrder[slotNumber] !== subjectId) {
                isWin = false;
            }
        } else {
            isWin = false;
        }
    });

    if (filledSlots < 6) {
        showError("❄️ Спочатку розкладіть усі 6 предметів у клітинки журналу! ❄️");
    } else if (isWin) {
        isGameWon = true;
        errorMsg.style.display = 'none';
        checkBtn.style.display = 'none';

        // З'являється 7-й урок «Канікули» та оголошення завуча
        holidaySlot.style.display = 'flex';
        vicePrincipalNotice.style.display = 'block';
        nextBtn.style.display = 'block';

        subjects.forEach(s => {
            s.setAttribute('draggable', 'false');
            s.style.cursor = 'default';
            s.classList.remove('selected-tap');
        });
    } else {
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * wrongJokes.length);
        } while (randomIndex === lastJokeIndex);
        lastJokeIndex = randomIndex;

        showError(wrongJokes[randomIndex]);
    }
});
