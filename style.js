// ===== CUSTOM CURSOR EFFECT =====
const cursor = document.querySelector('.cursor');
const cursorBlur = document.querySelector('.cursor-blur');

document.addEventListener('mousemove', (e) => {
    if (cursor && cursorBlur) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        cursorBlur.style.left = e.clientX + 'px';
        cursorBlur.style.top = e.clientY + 'px';
    }
});

// Change cursor on hover elements
document.querySelectorAll('button, a, .clickable').forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursor) cursor.style.opacity = '0.5';
    });
    el.addEventListener('mouseleave', () => {
        if (cursor) cursor.style.opacity = '1';
    });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== GALLERY DATA =====
const galleryItems = [
    {
        img: 'https://images.unsplash.com/photo-1573459430592-2096c52fbfa1?auto=format&fit=crop&w=500&q=85',
        title: 'Украшения для женщин',
        desc: 'Элегантные и современные варианты'
    },
    {
        img: 'https://images.unsplash.com/photo-1570976423496-5323f1e9153a?auto=format&fit=crop&w=500&q=85',
        title: 'Классические часы',
        desc: 'Аксессуары на все времена'
    },
    {
        img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=85',
        title: 'Сумки и кошельки',
        desc: 'Практичные и стильные решения'
    },
    {
        img: 'https://images.unsplash.com/photo-1572169786347-f3fa9d4540cf?auto=format&fit=crop&w=500&q=85',
        title: 'Шарфы и платки',
        desc: 'Добавьте жизни в ваш образ'
    },
    {
        img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=85',
        title: 'Солнцезащитные очки',
        desc: 'Защита и стиль одновременно'
    },
    {
        img: 'https://images.unsplash.com/photo-1543163521-9efb93c32d7b?auto=format&fit=crop&w=500&q=85',
        title: 'Ремни и пряжки',
        desc: 'Завершите свой образ'
    }
];

// ===== LOAD GALLERY =====
function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryItems.forEach((item, index) => {
        const element = document.createElement('div');
        element.className = 'gallery-item fade-in';
        element.style.animationDelay = (index * 0.1) + 's';
        element.innerHTML = `
            <img src="${item.img}" alt="${item.title}">
            <div class="gallery-overlay">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        galleryGrid.appendChild(element);
    });
}

// ===== ACCESSORIES DATA =====
const accessories = [
    {
        img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=85',
        name: 'Солнцезащитные очки',
        desc: 'Стильные защитные очки',
        rating: 4.5,
        price: '$89.99'
    },
    {
        img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=300&q=85',
        name: 'Кожаная сумка',
        desc: 'Качественная сумочка',
        rating: 5.0,
        price: '$149.99'
    },
    {
        img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=85',
        name: 'Наручные часы',
        desc: 'Классический аксессуар',
        rating: 4.8,
        price: '$249.99'
    },
    {
        img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=85',
        name: 'Ожерелье',
        desc: 'Элегантное украшение',
        rating: 5.0,
        price: '$79.99'
    },
    {
        img: 'https://images.unsplash.com/photo-1543163521-9efb93c32d7b?auto=format&fit=crop&w=300&q=85',
        name: 'Кожаный ремень',
        desc: 'Практичный аксессуар',
        rating: 4.6,
        price: '$59.99'
    },
    {
        img: 'https://images.unsplash.com/photo-1572169786347-f3fa9d4540cf?auto=format&fit=crop&w=300&q=85',
        name: 'Шелковый шарф',
        desc: 'Стильное дополнение',
        rating: 4.7,
        price: '$69.99'
    }
];

// ===== LOAD ACCESSORIES =====
function loadAccessories() {
    const accessoriesGrid = document.getElementById('accessoriesGrid');
    accessories.forEach((item, index) => {
        const stars = '★'.repeat(Math.floor(item.rating)) + '☆'.repeat(5 - Math.floor(item.rating));
        const element = document.createElement('div');
        element.className = 'accessory-card fade-in';
        element.style.animationDelay = (index * 0.1) + 's';
        element.innerHTML = `
            <img class="accessory-image" src="${item.img}" alt="${item.name}">
            <div class="accessory-info">
                <h4>${item.name}</h4>
                <p>${item.desc}</p>
                <div class="accessory-rating">
                    <span>${stars}</span>
                    <span>(${item.rating})</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.8rem;">
                    <span style="color: var(--primary); font-weight: bold;">${item.price}</span>
                    <button class="accessory-btn" onclick="addToCart('${item.name}')">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                </div>
            </div>
        `;
        accessoriesGrid.appendChild(element);
    });
}

// ===== BRANDS DATA =====
const brands = [
    { name: 'Gucci', icon: '👜', desc: 'Итальянская роскошь' },
    { name: 'Louis Vuitton', icon: '✨', desc: 'Парижский шик' },
    { name: 'Hermès', icon: '💎', desc: 'Премиум качество' },
    { name: 'Prada', icon: '👗', desc: 'Минимализм' },
    { name: 'Cartier', icon: '⌚', desc: 'Элегантность' },
    { name: 'Pandora', icon: '💍', desc: 'Современные украшения' }
];

// ===== LOAD BRANDS =====
function loadBrands() {
    const brandsGrid = document.getElementById('brandsGrid');
    brands.forEach((brand, index) => {
        const element = document.createElement('div');
        element.className = 'brand-card fade-in';
        element.style.animationDelay = (index * 0.1) + 's';
        element.innerHTML = `
            <div class="brand-logo">${brand.icon}</div>
            <h3>${brand.name}</h3>
            <p>${brand.desc}</p>
        `;
        brandsGrid.appendChild(element);
    });
}

// ===== COLLECTIONS DATA =====
const collections = [
    {
        img: 'https://images.unsplash.com/photo-1559949909-e9ec2ff51ae8?auto=format&fit=crop&w=400&q=85',
        name: 'Летняя коллекция',
        desc: 'Легкие и яркие аксессуары'
    },
    {
        img: 'https://images.unsplash.com/photo-1543163521-9efb93c32d7b?auto=format&fit=crop&w=400&q=85',
        name: 'Осенняя коллекция',
        desc: 'Теплые тона и текстуры'
    },
    {
        img: 'https://images.unsplash.com/photo-1572169786347-f3fa9d4540cf?auto=format&fit=crop&w=400&q=85',
        name: 'Зимняя коллекция',
        desc: 'Уютные и элегантные вещи'
    },
    {
        img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=85',
        name: 'Весенняя коллекция',
        desc: 'Свежие цвета и стили'
    }
];

// ===== LOAD COLLECTIONS =====
function loadCollections() {
    const collectionsGrid = document.getElementById('collectionsGrid');
    collections.forEach((collection, index) => {
        const element = document.createElement('div');
        element.className = 'collection-card fade-in';
        element.style.animationDelay = (index * 0.1) + 's';
        element.innerHTML = `
            <img src="${collection.img}" alt="${collection.name}">
            <div class="collection-overlay">
                <h3>${collection.name}</h3>
                <p>${collection.desc}</p>
            </div>
        `;
        collectionsGrid.appendChild(element);
    });
}

// ===== TIPS DATA =====
const tips = [
    {
        title: 'Правило трёх аксессуаров',
        desc: 'Используйте не более 3 аксессуаров одновременно. Это создаст гармоничный и сбалансированный образ без перегруженности.',
        link: '#'
    },
    {
        title: 'Баланс размеров',
        desc: 'Если вы носите большую сумку, выбирайте маленькие украшения. Крупные украшения хорошо смотрятся с небольшими аксессуарами.',
        link: '#'
    },
    {
        title: 'Цветовая гармония',
        desc: 'Выбирайте аксессуары, которые дополняют ваш наряд. Металлические оттенки (золото, серебро) обычно универсальны.',
        link: '#'
    },
    {
        title: 'Качество важнее количества',
        desc: 'Лучше иметь несколько качественных аксессуаров, чем много дешевых. Они дольше служат и выглядят лучше.',
        link: '#'
    },
    {
        title: 'Тип лица и украшения',
        desc: 'Подбирайте украшения в зависимости от типа вашего лица. Длинные серьги удлиняют лицо, короткие расширяют.',
        link: '#'
    },
    {
        title: 'Случай и стиль',
        desc: 'Адаптируйте аксессуары к случаю. Деловой образ требует минимализма, вечерний допускает более выразительные аксессуары.',
        link: '#'
    }
];

// ===== LOAD TIPS =====
function loadTips() {
    const tipsGrid = document.getElementById('tipsGrid');
    tips.forEach((tip, index) => {
        const element = document.createElement('div');
        element.className = 'tip-card fade-in';
        element.style.animationDelay = (index * 0.1) + 's';
        element.innerHTML = `
            <h3>${tip.title}</h3>
            <p>${tip.desc}</p>
            <a href="${tip.link}">Узнать больше →</a>
        `;
        tipsGrid.appendChild(element);
    });
}

// ===== MUSIC PLAYER =====
const bgAudio = document.getElementById('bgAudio');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const progressBar = document.getElementById('progressBar');
const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;

// Create audio element with proper source
const audioElement = new Audio();
audioElement.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
audioElement.loop = true;
audioElement.volume = 0.3;

if (playBtn) {
    playBtn.addEventListener('click', playMusic);
}

if (pauseBtn) {
    pauseBtn.addEventListener('click', pauseMusic);
}

if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
}

audioElement.addEventListener('timeupdate', updateProgress);

function playMusic() {
    audioElement.play();
    if (playBtn && pauseBtn) {
        playBtn.style.display = 'none';
        pauseBtn.style.display = 'flex';
    }
    isPlaying = true;
    updateMusicIcon();
    showNotification('🎵 Музыка воспроизводится');
}

function pauseMusic() {
    audioElement.pause();
    if (pauseBtn && playBtn) {
        pauseBtn.style.display = 'none';
        playBtn.style.display = 'flex';
    }
    isPlaying = false;
    updateMusicIcon();
}

function toggleMusic() {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function updateProgress() {
    if (progressBar) {
        const progress = (audioElement.currentTime / audioElement.duration) * 100;
        progressBar.style.width = progress + '%';
    }
}

function updateMusicIcon() {
    if (musicToggle) {
        musicToggle.innerHTML = isPlaying ? 
            '<i class="fas fa-volume-up"></i>' : 
            '<i class="fas fa-music"></i>';
    }
}

// ===== LOGIN MODAL =====
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');

if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        if (loginModal) {
            loginModal.classList.add('show');
        }
    });
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

function handleLogin(event) {
    event.preventDefault();
    showNotification('✓ Успешный вход в аккаунт!');
    closeModal('loginModal');
    setTimeout(() => {
        if (loginBtn) {
            loginBtn.innerHTML = '<i class="fas fa-user-check"></i>';
        }
    }, 500);
}

// ===== QUIZ =====
function submitQuiz() {
    const selected = document.querySelector('input[name="style"]:checked');
    if (!selected) {
        showNotification('Пожалуйста, выберите стиль!');
        return;
    }

    const styles = {
        'minimalist': 'Ваш стиль: Минимализм 🎨 - выбирайте аксессуары простых форм',
        'classic': 'Ваш стиль: Классика 💎 - ищите элегантные и вечные аксессуары',
        'casual': 'Ваш стиль: Casual 👟 - комфортные и практичные аксессуары для вас',
        'glamor': 'Ваш стиль: Гламур ✨ - блестящие и выразительные аксессуары'
    };

    showNotification(styles[selected.value]);
    document.querySelector('input[name="style"]:checked').checked = false;
}

// ===== CART FUNCTIONALITY =====
let cartCount = 0;

function addToCart(itemName) {
    cartCount++;
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
    showNotification(`✓ "${itemName}" добавлено в корзину!`);
}

// ===== NOTIFICATIONS =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===== SUBSCRIPTION =====
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    showNotification(`✓ Вы подписались на рассылку на ${email}!`);
    event.target.reset();
}

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
let isDarkMode = false;

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        if (isDarkMode) {
            document.body.style.filter = 'invert(1) hue-rotate(180deg)';
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.style.filter = 'invert(0)';
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// ===== SMOOTH SCROLL =====
function smoothScroll(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// ===== CAROUSEL NAVIGATION =====
const prevBrandBtn = document.getElementById('prevBrand');
const nextBrandBtn = document.getElementById('nextBrand');

if (prevBrandBtn) {
    prevBrandBtn.addEventListener('click', () => {
        const brandsGrid = document.getElementById('brandsGrid');
        if (brandsGrid) {
            brandsGrid.scrollBy({ left: -300, behavior: 'smooth' });
        }
    });
}

if (nextBrandBtn) {
    nextBrandBtn.addEventListener('click', () => {
        const brandsGrid = document.getElementById('brandsGrid');
        if (brandsGrid) {
            brandsGrid.scrollBy({ left: 300, behavior: 'smooth' });
        }
    });
}

// ===== CLOSE MODAL ON OUTSIDE CLICK =====
window.addEventListener('click', (e) => {
    const modal = document.getElementById('loginModal');
    if (modal && e.target === modal) {
        closeModal('loginModal');
    }
});

// ===== INITIALIZE PAGE =====
document.addEventListener('DOMContentLoaded', () => {
    loadGallery();
    loadAccessories();
    loadBrands();
    loadCollections();
    loadTips();
    
    // Add parallax effect
    setupParallax();
    
    // Add fade-in class to all feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.animationDelay = (index * 0.2) + 's';
    });

    // Initialize particles
    createParticles();
});

// ===== PARALLAX EFFECT =====
function setupParallax() {
    document.addEventListener('mousemove', (e) => {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        parallaxElements.forEach(el => {
            const speed = el.dataset.parallax;
            el.style.transform = `translate(${x * speed * 10}px, ${y * speed * 10}px)`;
        });
    });
}

// ===== CREATE PARTICLES ANIMATION =====
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(212, 175, 55, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            top: ${Math.random() * window.innerHeight}px;
            left: ${Math.random() * window.innerWidth}px;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
        `;
        particlesContainer.appendChild(particle);
    }
}

// ===== MODAL FUNCTIONS =====
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Populate modal content if needed
        if (modalId === 'galleryModal') {
            populateGalleryModal();
        } else if (modalId === 'accessoriesModal') {
            populateAccessoriesModal();
        } else if (modalId === 'brandsModal') {
            populateBrandsModal();
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// Close modal on background click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// ===== POPULATE GALLERY MODAL =====
function populateGalleryModal() {
    const modalGalleryGrid = document.getElementById('modalGalleryGrid');
    if (!modalGalleryGrid || modalGalleryGrid.children.length > 0) return;
    
    galleryItems.forEach((item) => {
        const element = document.createElement('div');
        element.className = 'modal-gallery-item fade-in';
        element.innerHTML = `<img src="${item.img}" alt="${item.title}">`;
        element.style.cursor = 'pointer';
        element.addEventListener('click', () => {
            showNotification(`✨ ${item.title}`);
        });
        modalGalleryGrid.appendChild(element);
    });
}

// ===== POPULATE ACCESSORIES MODAL =====
function populateAccessoriesModal() {
    const modalAccessoriesGrid = document.getElementById('modalAccessoriesGrid');
    if (!modalAccessoriesGrid || modalAccessoriesGrid.children.length > 0) return;
    
    accessories.forEach((item) => {
        const element = document.createElement('div');
        element.className = 'modal-accessory-card fade-in';
        element.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="modal-accessory-img">
            <div class="modal-accessory-info">
                <h4>${item.name}</h4>
                <p>${item.desc}</p>
                <div class="accessory-rating">
                    <i class="fas fa-star"></i> ${item.rating}
                </div>
                <p style="font-weight: 600; color: var(--primary); margin-top: 0.5rem;">${item.price}</p>
            </div>
        `;
        element.style.cursor = 'pointer';
        element.addEventListener('click', () => {
            addToCart(item.name);
        });
        modalAccessoriesGrid.appendChild(element);
    });
}

// ===== POPULATE BRANDS MODAL =====
function populateBrandsModal() {
    const modalBrandsGrid = document.getElementById('modalBrandsGrid');
    if (!modalBrandsGrid || modalBrandsGrid.children.length > 0) return;
    
    brands.forEach((brand) => {
        const element = document.createElement('div');
        element.className = 'modal-brand-card fade-in';
        element.innerHTML = `
            <div class="modal-brand-logo"><i class="${brand.icon}"></i></div>
            <h3>${brand.name}</h3>
            <p>${brand.desc}</p>
        `;
        element.style.cursor = 'pointer';
        element.addEventListener('click', () => {
            showNotification(`🏆 ${brand.name}`);
        });
        modalBrandsGrid.appendChild(element);
    });
}

// ===== QUIZ MODAL SUBMIT =====
function submitQuizModal() {
    const selected = document.querySelector('input[name="styleModal"]:checked');
    if (!selected) {
        showNotification('⚠️ Пожалуйста, выберите стиль!');
        return;
    }
    
    const result = getQuizResult(selected.value);
    showNotification(`✨ Ваш стиль: ${result}`);
    closeModal('quizModal');
}

// ===== LOG LOADED =====
console.log('✨ StyleSense Pro загружен успешно! Горячие клавиши: M - музыка, T - тема, ESC - закрыть модаль');
