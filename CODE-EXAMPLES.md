<!-- ===================== ПРИМЕРЫ КОДА ===================== -->

<!-- ПРИМЕР 1: ДОБАВИТЬ НОВУЮ КНОПКУ -->
<!-- Файл: complete-index.html -->
<!-- Где-то в нужном месте добавьте: -->

<button class="btn btn-primary">
    <i class="fas fa-download"></i> Скачать каталог
</button>

<!-- CSS автоматически применится к .btn и .btn-primary -->

---

<!-- ПРИМЕР 2: ДОБАВИТЬ НОВУЮ СЕКЦИЮ -->
<!-- Файл: complete-index.html -->

<section id="portfolio" class="section">
    <div class="container">
        <h2 class="section-title">
            <i class="fas fa-briefcase"></i> Портфолио
        </h2>
        <p class="section-subtitle">Наши лучшие работы</p>
        
        <div class="portfolio-grid">
            <!-- Добавьте ваши работы здесь -->
        </div>
    </div>
</section>

<!-- Потом добавьте ссылку в навигацию: -->
<li><a href="#portfolio" class="nav-link">Портфолио</a></li>

---

<!-- ПРИМЕР 3: ВСТРОИТЬ ДРУГОЕ ВИДЕО -->
<!-- Файл: complete-index.html -->

<!-- Найдите текущее видео: -->
<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ"></iframe>

<!-- И замените на свое. Формула: -->
<!-- https://www.youtube.com/embed/[VIDEO_ID] -->

<!-- Например, для видео https://www.youtube.com/watch?v=qwerty1234 -->
<!-- ID будет: qwerty1234 -->
<!-- А embed-ссылка: https://www.youtube.com/embed/qwerty1234 -->

---

<!-- ПРИМЕР 4: ДОБАВИТЬ КАРТОЧКУ КОНТАКТА -->
<!-- Файл: complete-index.html -->
<!-- В section#contact добавьте: -->

<div class="contact-card">
    <i class="fas fa-map"></i>
    <h3>Офис</h3>
    <p>Москва, Россия</p>
</div>

---

<!-- ПРИМЕР 5: ДОБАВИТЬ ЭЛЕМЕНТ В ГАЛЕРЕЮ -->
<!-- Файл: complete-index.html -->
<!-- В .gallery-grid добавьте: -->

<div class="gallery-item">
    <img src="https://images.unsplash.com/photo-xxxxxxxx" alt="Описание">
    <div class="gallery-overlay">
        <h3>Название работы</h3>
    </div>
</div>

---

<!-- ===================== CSS ПРИМЕРЫ ===================== -->

/* ПРИМЕР 1: ИЗМЕНИТЬ ЦВЕТ КНОПКИ */
/* Файл: complete-style.css */

.btn-primary {
    background: #3498db;      /* Новый цвет */
    color: var(--white);
}

.btn-primary:hover {
    background: #2980b9;      /* Цвет при наведении */
}

---

/* ПРИМЕР 2: ДОБАВИТЬ НОВЫЙ КЛАСС */
/* Файл: complete-style.css */

.btn-secondary {
    background: transparent;
    color: var(--primary);
    border: 2px solid var(--primary);
}

.btn-secondary:hover {
    background: var(--primary);
    color: var(--white);
}

---

/* ПРИМЕР 3: СОЗДАТЬ НОВЫЙ КОМПОНЕНТ */
/* Файл: complete-style.css */

.card {
    background: var(--white);
    border-radius: 15px;
    padding: 2rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transition: var(--transition);
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
}

---

/* ПРИМЕР 4: ДОБАВИТЬ СВОЮ АНИМАЦИЮ */
/* Файл: complete-style.css */

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(-50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.animated-element {
    animation: slideIn 0.6s ease;
}

---

/* ПРИМЕР 5: ИЗМЕНИТЬ RESPONSIVE ТОЧКИ */
/* Файл: complete-style.css */
/* По умолчанию: 768px и 480px */

/* Для больших экранов (1920px+): */
@media (min-width: 1920px) {
    .container {
        max-width: 1400px;
    }
    
    .section-title {
        font-size: 4rem;
    }
}

---

<!-- ===================== JAVASCRIPT ПРИМЕРЫ ===================== -->

// ПРИМЕР 1: ДОБАВИТЬ ПРОСТОЙ КЛИК-ОБРАБОТЧИК
// Файл: complete-script.js

const myButton = document.getElementById('myButton');

myButton.addEventListener('click', () => {
    console.log('Кнопка нажата!');
    alert('Привет!');
});

---

// ПРИМЕР 2: ОТПРАВИТЬ ФОРМУ НА СЕРВЕР
// Файл: complete-script.js

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    
    const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData
    });
    
    if (response.ok) {
        alert('Сообщение отправлено!');
        contactForm.reset();
    }
});

---

// ПРИМЕР 3: ПОКАЗАТЬ ТОСТ (УВЕДОМЛЕНИЕ)
// Файл: complete-script.js

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // Добавьте CSS класс:
    // .toast {
    //     position: fixed;
    //     bottom: 20px;
    //     right: 20px;
    //     background: #27ae60;
    //     color: white;
    //     padding: 1rem 2rem;
    //     border-radius: 5px;
    //     animation: slideUp 0.3s ease;
    // }
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Использование:
// showToast('Успешно!');

---

// ПРИМЕР 4: ДОБАВИТЬ ПОДСЧЕТ ПРОСМОТРОВ
// Файл: complete-script.js

let viewCount = localStorage.getItem('viewCount') || 0;
viewCount++;

localStorage.setItem('viewCount', viewCount);

console.log('Вы посетили сайт ' + viewCount + ' раз');

---

// ПРИМЕР 5: ОТПРАВИТЬ СОБЫТИЕ АНАЛИТИКИ
// Файл: complete-script.js

function trackEvent(eventName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName);
    }
}

// Использование:
// trackEvent('play_audio');
// trackEvent('watch_video');

---

<!-- ===================== ИНТЕГРАЦИИ ===================== -->

<!-- ПРИМЕР: ДОБАВИТЬ GOOGLE ANALYTICS -->
<!-- Файл: complete-index.html, в <head> -->

<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
</script>

<!-- Замените G-XXXXXXXXXX на ваш ID -->

---

<!-- ПРИМЕР: ДОБАВИТЬ ЯНДЕКС.МЕТРИКУ -->
<!-- Файл: complete-index.html, перед </body> -->

<!-- Yandex.Metrica -->
<script type="text/javascript" >
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,
    a.parentNode.insertBefore(k,a)})
    (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    
    ym(87654321, "init", {
        clickmap:true,
        trackLinks:true,
        accurateTrackBounce:true
    });
</script>
<noscript><div><img src="https://mc.yandex.ru/watch/87654321" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
<!-- /Yandex.Metrica -->

<!-- Замените 87654321 на ваш ID -->

---

<!-- ПРИМЕР: ДОБАВИТЬ ЧАТ ПОДДЕРЖКИ (LiveChat) -->
<!-- Файл: complete-index.html, перед </body> -->

<script>
    window.__lc = window.__lc || {};
    window.__lc.license = 1234567;
    ;(function() {
        var lc = document.createElement('script'); lc.type = 'text/javascript'; lc.async = true;
        lc.src = ('https:' == document.location.protocol ? 'https://' : 'http://') + 'cdn.livechatinc.com/tracking.js';
        var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(lc, s);
    })();
</script>

<!-- Замените 1234567 на ваш license ID -->

---

<!-- ===================== SEO ПРИМЕРЫ ===================== -->

<!-- ПРИМЕР: ДОБАВИТЬ META TAGS -->
<!-- Файл: complete-index.html, в <head> -->

<meta name="description" content="Описание страницы для поисковых систем">
<meta name="keywords" content="видео, музыка, аксессуары, стиль">
<meta name="author" content="StyleSense Pro">

<!-- Open Graph (для социальных сетей) -->
<meta property="og:title" content="StyleSense Pro">
<meta property="og:description" content="Видео контент и музыка для вдохновения">
<meta property="og:image" content="https://example.com/image.jpg">
<meta property="og:url" content="https://example.com">

---

<!-- ПРИМЕР: STRUCTURED DATA (Schema.org) -->
<!-- Файл: complete-index.html -->

<script type="application/ld+json">
{
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "StyleSense Pro",
    "url": "https://example.com",
    "logo": "https://example.com/logo.png",
    "sameAs": [
        "https://instagram.com/stylesense",
        "https://facebook.com/stylesense"
    ]
}
</script>

---

**Готово! Используйте эти примеры как шаблоны для расширения функционала сайта.** 🚀
