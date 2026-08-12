// ---------- БУРГЕР ----------
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav'); // у нас нет навигации в хедере, поэтому убираем

// (можно оставить для мобильного меню, если добавить)

// ---------- КАРУСЕЛЬ ВРАЧЕЙ ----------
const track = document.getElementById('doctorsTrack');
const prevBtn = document.getElementById('docPrev');
const nextBtn = document.getElementById('docNext');
let currentIndex = 0;
const cards = document.querySelectorAll('.doctor-card');
const totalCards = cards.length;
const visibleCards = window.innerWidth <= 768 ? 2 : 4;
const maxIndex = Math.max(0, totalCards - visibleCards);

function updateCarousel() {
    const offset = -currentIndex * (100 / visibleCards);
    track.style.transform = `translateX(${offset}%)`;
}

nextBtn.addEventListener('click', () => {
    if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
    }
});

// Обновление при изменении размера окна
window.addEventListener('resize', () => {
    const newVisible = window.innerWidth <= 768 ? 2 : 4;
    if (newVisible !== visibleCards) {
        // Можно пересчитать maxIndex, но для простоты оставим
    }
});

// ---------- НОВОСТИ ----------
const newsData = [
    {
        date: '25 декабря 2025',
        title: 'С Новым годом! 🎄',
        description: 'Поздравляем с наступающим Новым годом! Клиника работает по праздничному графику.',
        badge: 'Поздравление'
    },
    {
        date: '3 марта 2026',
        title: 'Скидка 20% на имплантацию',
        description: 'В честь 8 Марта скидка 20% на установку имплантов до 15 марта.',
        badge: '🔥 Акция'
    },
    {
        date: '20 февраля 2026',
        title: 'Бесплатная 3D-диагностика',
        description: 'При первом визите — бесплатная томография и консультация хирурга.',
        badge: '⭐ Спецпредложение'
    }
];

const newsGrid = document.getElementById('newsGrid');
newsGrid.innerHTML = newsData.map(item => `
    <div class="news-card">
        <div class="news-card__date">${item.date}</div>
        <div class="news-card__badge">${item.badge}</div>
        <h3 class="news-card__title">${item.title}</h3>
        <p class="news-card__desc">${item.description}</p>
    </div>
`).join('');

// ---------- ФОРМА ----------
const form = document.getElementById('appointmentForm');
const successBlock = document.getElementById('formSuccess');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!name || name.length < 2) {
        alert('Пожалуйста, введите ваше имя (минимум 2 символа).');
        return;
    }
    if (!phone || phone.length < 5) {
        alert('Пожалуйста, введите номер телефона.');
        return;
    }

    const formData = {
        name: name,
        phone: phone,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value.trim()
    };

    console.log('✅ Заявка в 1011 Stom:', formData);

    form.reset();
    form.style.display = 'none';
    successBlock.classList.remove('hidden');

    setTimeout(() => {
        form.style.display = 'flex';
        successBlock.classList.add('hidden');
    }, 3000);
});

// ---------- МАСКА ТЕЛЕФОНА ----------
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function() {
    let raw = this.value.replace(/\D/g, '');
    if (raw.length > 11) raw = raw.slice(0, 11);
    let formatted = '';
    if (raw.length > 0) {
        formatted = '+7';
        if (raw.length > 1) {
            formatted += ' (' + raw.slice(1, 4);
        }
        if (raw.length >= 5) {
            formatted += ') ' + raw.slice(4, 7);
        }
        if (raw.length >= 8) {
            formatted += '-' + raw.slice(7, 9);
        }
        if (raw.length >= 10) {
            formatted += '-' + raw.slice(9, 11);
        }
        this.value = formatted;
    }
});