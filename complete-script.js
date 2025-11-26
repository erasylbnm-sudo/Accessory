/* ===================== МОБИЛЬНОЕ МЕНЮ ===================== */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Открытие/закрытие меню при клике на гамбургер
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

/* ===================== SMOOTH SCROLL ===================== */
function scrollTo(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ===================== AUDIO PLAYER - ОСНОВНАЯ ЛОГИКА ===================== */
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const progressFill = document.getElementById('progressFill');
const progressBar = document.querySelector('.progress-bar');
const currentTimeDisplay = document.getElementById('currentTime');
const durationDisplay = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const downloadBtn = document.getElementById('downloadBtn');

// ОБРАБОТЧИК КНОПКИ PLAY
playBtn.addEventListener('click', () => {
    audioPlayer.play();
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'flex';
});

// ОБРАБОТЧИК КНОПКИ PAUSE
pauseBtn.addEventListener('click', () => {
    audioPlayer.pause();
    pauseBtn.style.display = 'none';
    playBtn.style.display = 'flex';
});

// ОБНОВЛЕНИЕ PROGRESS BAR ПО МЕРЕ ВОСПРОИЗВЕДЕНИЯ
audioPlayer.addEventListener('timeupdate', () => {
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration;
    
    // Обновляем прогресс бар
    const progress = (currentTime / duration) * 100 || 0;
    progressFill.style.width = progress + '%';
    
    // Обновляем отображение времени
    currentTimeDisplay.textContent = formatTime(currentTime);
});

// ОБНОВЛЕНИЕ DURATION КОГДА ЗАГРУЖАЕТСЯ МЕТАДАННЫЕ
audioPlayer.addEventListener('loadedmetadata', () => {
    durationDisplay.textContent = formatTime(audioPlayer.duration);
});

// КЛИК НА PROGRESS BAR ДЛЯ ПЕРЕМОТКИ
progressBar.addEventListener('click', (e) => {
    const barWidth = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    audioPlayer.currentTime = (clickX / barWidth) * duration;
});

// CONTROL ГРОМКОСТИ
volumeSlider.addEventListener('input', (e) => {
    audioPlayer.volume = e.target.value / 100;
});

// КНОПКА СКАЧИВАНИЯ (демонстрация)
downloadBtn.addEventListener('click', () => {
    alert('Функция скачивания будет активна, когда вы добавите свой mp3 файл в папку /assets');
});

// ФУНКЦИЯ ДЛЯ ФОРМАТИРОВАНИЯ ВРЕМЕНИ
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// ДЕМО-РЕЖИМ: Если файл music.mp3 не найден, показываем уведомление
audioPlayer.addEventListener('error', () => {
    console.warn('⚠️ Файл audio не найден. Пожалуйста, добавьте music.mp3 в папку /assets');
    alert('Файл music.mp3 не найден. Положите его в папку /assets/');
});

/* ===================== FORM VALIDATION ===================== */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Простая валидация
    if (name.length < 3) {
        alert('Имя должно быть длиннее 3 символов');
        return;
    }
    
    if (!validateEmail(email)) {
        alert('Пожалуйста, введите корректный email');
        return;
    }
    
    if (message.length < 10) {
        alert('Сообщение должно быть длиннее 10 символов');
        return;
    }
    
    // Отправка (здесь можно добавить реальную отправку на сервер)
    alert(`✓ Спасибо, ${name}! Ваше сообщение успешно отправлено!\n\nМы ответим вам на ${email}`);
    
    // Очищаем форму
    contactForm.reset();
});

// ФУНКЦИЯ ВАЛИДАЦИИ EMAIL
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/* ===================== ГАЛЕРЕЯ - LAZY LOADING ===================== */
const galleryItems = document.querySelectorAll('.gallery-item');

// Используем Intersection Observer для ленивой загрузки
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target.querySelector('img');
            // Изображение уже загружено, но можно добавить анимацию
            entry.target.style.animation = 'fadeIn 0.6s ease';
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

galleryItems.forEach(item => {
    imageObserver.observe(item);
});

/* ===================== SCROLL INDICATOR ===================== */
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Здесь можно добавить scroll indicator если нужно
});

/* ===================== KEYBOARD SHORTCUTS ===================== */
document.addEventListener('keydown', (e) => {
    // SPACE - Play/Pause
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        if (audioPlayer.paused) {
            playBtn.click();
        } else {
            pauseBtn.click();
        }
    }
    
    // Стрелка вверх - громче
    if (e.code === 'ArrowUp') {
        e.preventDefault();
        volumeSlider.value = Math.min(100, parseInt(volumeSlider.value) + 10);
        audioPlayer.volume = volumeSlider.value / 100;
    }
    
    // Стрелка вниз - тише
    if (e.code === 'ArrowDown') {
        e.preventDefault();
        volumeSlider.value = Math.max(0, parseInt(volumeSlider.value) - 10);
        audioPlayer.volume = volumeSlider.value / 100;
    }
});

/* ===================== CONSOLE MESSAGE ===================== */
console.log('%c✨ StyleSense Pro готов к работе!', 'color: #d4af37; font-size: 16px; font-weight: bold;');
console.log('%c📝 Горячие клавиши:', 'color: #d4af37; font-size: 12px;');
console.log('%c• SPACE - Play/Pause\n• ↑ - Громче\n• ↓ - Тише', 'color: #a0a0a0; font-size: 11px;');
console.log('%c🎵 Не забудьте добавить файл music.mp3 в папку /assets', 'color: #c89a6b; font-size: 11px;');

/* ===================== PERFORMANCE OPTIMIZATION ===================== */
// Ленивая загрузка скриптов (если будут дополнительные скрипты)
window.addEventListener('load', () => {
    console.log('✓ Все ресурсы загружены');
});

// Обработчик ошибок при загрузке видео YouTube
window.addEventListener('error', (e) => {
    if (e.message.includes('iframe')) {
        console.warn('⚠️ Ошибка при загрузке YouTube видео');
    }
});
