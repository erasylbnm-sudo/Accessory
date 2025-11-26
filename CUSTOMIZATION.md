# ПРИМЕРЫ КАСТОМИЗАЦИИ

## 1. Изменить YouTube видео

**Текущее видео:**
```html
<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ">
```

**Как изменить:**
1. Найдите видео на YouTube
2. Нажмите "Поделиться" → "Встроить"
3. Скопируйте ID видео из URL
4. Замените `dQw4w9WgXcQ` на свой ID

**Примеры ID видео:**
- Rickroll: `dQw4w9WgXcQ`
- Music Video: `V1eYniJ0x5w` 
- Tutorial: `9bZkp7q19f0`

---

## 2. Изменить цветовую схему

**Файл:** `complete-style.css`

**Найдите:**
```css
:root {
    --primary: #d4af37;      /* Золото */
    --secondary: #f5d0d6;    /* Розовый */
    --dark: #1a1a1a;         /* Черный */
    --light: #fdf9f5;        /* Бежевый */
    --gray: #a0a0a0;         /* Серый */
    --accent: #c89a6b;       /* Коричневый */
    --white: #ffffff;        /* Белый */
}
```

**Примеры цветовых схем:**

### Синяя тема
```css
--primary: #3498db;      /* Синий */
--accent: #2980b9;       /* Темно-синий */
--light: #ecf0f1;        /* Светло-серый */
```

### Зеленая тема
```css
--primary: #27ae60;      /* Зеленый */
--accent: #229954;       /* Темно-зеленый */
--light: #d5f4e6;        /* Светло-зеленый */
```

### Красная тема (для urgency)
```css
--primary: #e74c3c;      /* Красный */
--accent: #c0392b;       /* Темно-красный */
--light: #fadbd8;        /* Светло-красный */
```

---

## 3. Добавить новую навигационную ссылку

**Файл:** `complete-index.html`

**Найдите:**
```html
<ul class="nav-menu">
    <li><a href="#home" class="nav-link">Главная</a></li>
    <li><a href="#video" class="nav-link">Видео</a></li>
    <!-- Добавьте новую ссылку здесь -->
</ul>
```

**Добавьте:**
```html
<li><a href="#blog" class="nav-link">Блог</a></li>
```

**Потом создайте новую секцию:**
```html
<section id="blog" class="section">
    <div class="container">
        <h2 class="section-title">Блог</h2>
        <p class="section-subtitle">Статьи и новости</p>
        <!-- Ваш контент блога -->
    </div>
</section>
```

---

## 4. Изменить логотип

**Файл:** `complete-index.html`

**Текущий логотип:**
```html
<div class="logo">
    <i class="fas fa-crown"></i>
    <span>StyleSense</span>
</div>
```

**Варианты иконок (Font Awesome):**
- `fa-crown` - корона
- `fa-star` - звезда
- `fa-heart` - сердце
- `fa-gem` - драгоценный камень
- `fa-music` - нота
- `fa-film` - кинопленка
- `fa-palette` - палитра красок

**Пример с музыкой:**
```html
<div class="logo">
    <i class="fas fa-music"></i>
    <span>MyMusic</span>
</div>
```

---

## 5. Добавить фавикон (иконка в вкладке браузера)

**Файл:** `complete-index.html`

**В `<head>` добавьте:**
```html
<link rel="icon" href="favicon.ico" type="image/x-icon">
<!-- или -->
<link rel="icon" href="assets/logo.png" type="image/png">
```

---

## 6. Изменить текст контакта

**Файл:** `complete-index.html`

**Найдите контактные карточки:**
```html
<div class="contact-card">
    <i class="fas fa-map-marker-alt"></i>
    <h3>Адрес</h3>
    <p>Москва, ул. Премиум, д. 123</p>
</div>
```

**Измените на свои данные:**
```html
<div class="contact-card">
    <i class="fas fa-map-marker-alt"></i>
    <h3>Адрес</h3>
    <p>Санкт-Петербург, ул. Невский, д. 1</p>
</div>
```

---

## 7. Добавить социальные сети в footer

**Файл:** `complete-index.html`

**Найдите footer:**
```html
<div class="social-links">
    <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
    <a href="#" class="social-link"><i class="fab fa-facebook"></i></a>
    <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
    <a href="#" class="social-link"><i class="fab fa-youtube"></i></a>
</div>
```

**Замените # на ссылки:**
```html
<div class="social-links">
    <a href="https://instagram.com/yourprofile" class="social-link"><i class="fab fa-instagram"></i></a>
    <a href="https://facebook.com/yourprofile" class="social-link"><i class="fab fa-facebook"></i></a>
    <a href="https://twitter.com/yourprofile" class="social-link"><i class="fab fa-twitter"></i></a>
    <a href="https://youtube.com/yourchannel" class="social-link"><i class="fab fa-youtube"></i></a>
</div>
```

---

## 8. Увеличить/Уменьшить размер шрифта

**Файл:** `complete-style.css`

**Hero title (главный заголовок):**
```css
.hero-title {
    font-size: 4.5rem;  /* Измените это значение */
}
```

**Значения по размерам:**
- 2rem = маленький
- 3rem = средний
- 4.5rem = большой
- 6rem = очень большой

**Section title:**
```css
.section-title {
    font-size: 3rem;    /* Измените это значение */
}
```

---

## 9. Изменить скорость анимаций

**Файл:** `complete-style.css`

**Найдите:**
```css
:root {
    --transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.2);
}
```

**Измените 0.3s на:**
- `0.1s` - очень быстрая
- `0.2s` - быстрая
- `0.5s` - медленная
- `1s` - очень медленная

---

## 10. Добавить свой шрифт

**Файл:** `complete-index.html`

**В `<head>` добавьте (например, Roboto):**
```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
```

**Потом в CSS:**
```css
body {
    font-family: 'Roboto', sans-serif;  /* Измените имя шрифта */
}
```

---

## ПОЛЕЗНЫЕ РЕСУРСЫ

### Иконки
- Font Awesome: https://fontawesome.com/icons
- Material Icons: https://fonts.google.com/icons
- Feather Icons: https://feathericons.com/

### Шрифты
- Google Fonts: https://fonts.google.com
- FontSquirrel: https://www.fontsquirrel.com

### Цвета
- Color Picker: https://htmlcolorcodes.com
- Palette Generator: https://coolors.co
- Gradient Generator: https://cssgradient.io

### Изображения
- Unsplash: https://unsplash.com
- Pexels: https://pexels.com
- Pixabay: https://pixabay.com

### Musik (Royalty Free)
- YouTube Audio Library: https://www.youtube.com/audiolibrary
- Freepik Music: https://freepik.com/music
- Bensound: https://www.bensound.com

---

**Любые вопросы? Обращайтесь!** 🚀
