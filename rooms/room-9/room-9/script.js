// Генерація сніжинок
const snowflakesContainer = document.getElementById('snowflakes');
for (let i = 0; i < 30; i++) {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.innerHTML = '❄';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = (Math.random() * 3 + 4) + 's, ' + (Math.random() * 2 + 2) + 's';
    snowflake.style.animationDelay = (Math.random() * 5) + 's, ' + (Math.random() * 5) + 's';
    snowflake.style.opacity = Math.random() * 0.7 + 0.3;
    snowflakesContainer.appendChild(snowflake);
}

// Логіка Drag and Drop
const subjects = document.querySelectorAll('.subject');
const slots = document.querySelectorAll('.slot');
const pool = document.getElementById('pool');
const checkBtn = document.getElementById('checkBtn');
const nextBtn = document.getElementById('nextBtn');
const successMsg = document.getElementById('successMessage');
const errorMsg = document.getElementById('errorMessage');

let draggedItem = null;

subjects.forEach(subject => {
    subject.addEventListener('dragstart', function() {
        draggedItem = this;
        setTimeout(() => this.style.opacity = '0.5', 0);
    });
    
    subject.addEventListener('dragend', function() {
        setTimeout(() => {
            if (draggedItem) {
                draggedItem.style.opacity = '1';
                draggedItem = null;
            }
        }, 0);
    });
});

const dropZones = [...slots, pool];

dropZones.forEach(zone => {
    zone.addEventListener('dragover', e => {
        e.preventDefault();
        zone.classList.add('drag-over');
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('drag-over');
    });

    zone.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('drag-over');
        
        if (draggedItem) {
            if (this.classList.contains('slot') && this.children.length > 0) {
                pool.appendChild(this.children[0]);
            }
            this.appendChild(draggedItem);
        }
    });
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

checkBtn.addEventListener('click', () => {
    let isWin = true;
    let filledSlots = 0;

    slots.forEach(slot => {
        const slotNumber = slot.getAttribute('data-slot');
        if (slot.children.length > 0) {
            filledSlots++;
            const subjectId = slot.children[0].getAttribute('data-id');
            if (correctOrder[slotNumber] !== subjectId) {
                isWin = false;
            }
        } else {
            isWin = false;
        }
    });

    if (filledSlots < 6) {
        errorMsg.textContent = "❄️ Спочатку заповніть усі 6 уроків! ❄️";
        errorMsg.style.display = 'block';
        successMsg.style.display = 'none';
    } else if (isWin) {
        successMsg.style.display = 'block';
        errorMsg.style.display = 'none';
        nextBtn.style.display = 'block';
        checkBtn.style.display = 'none';
        
        subjects.forEach(s => {
            s.setAttribute('draggable', 'false');
            s.style.cursor = 'default';
        });
    } else {
        errorMsg.textContent = "❄️ Десь помилка! Перечитайте підказки і спробуйте ще раз. ❄️";
        errorMsg.style.display = 'block';
        successMsg.style.display = 'none';
    }
});