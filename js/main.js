/* EKATERINA — Digital Creator (Green) */
document.addEventListener('DOMContentLoaded', () => {

    // Header scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 20);
    });

    // Burger menu
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    burger?.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close nav on link click
    nav?.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ========== PORTFOLIO EDITORIAL GRID ==========

    const categories = [
        { id: 'video', title: 'Видео', cover: 'Галерея/Видео/Видео шапка.png', folder: 'Галерея/Видео' },
        { id: 'illustrations', title: 'Иллюстрации', cover: 'Галерея/Картинки/Картинки обложка.png', folder: 'Галерея/Картинки' },
        { id: 'infographics', title: 'Инфографика', cover: 'Галерея/Инфографика/Инфографика обложка.png', folder: 'Галерея/Инфографика' },
        { id: 'stories', title: 'Истории', cover: 'Галерея/Истории/Истории обложка.jpg', folder: 'Галерея/Истории' },
        { id: 'photo', title: 'Фото', cover: 'Галерея/Фото/Фото обложка.jpg', folder: 'Галерея/Фото' },
        { id: 'product', title: 'Товары', cover: 'Галерея/Товары/Товары обложка.png', folder: 'Галерея/Товары' },
        { id: 'postcards', title: 'Открытки', cover: 'Галерея/Открытки/Открытки обложка.jpeg', folder: 'Галерея/Открытки' },
        { id: 'songs', title: 'Песни', cover: 'Галерея/Песни/Песни обложка.jpg', folder: 'Галерея/Песни' },
        { id: 'caricatures', title: 'Шаржи', cover: 'Галерея/шаржи/Шаржи обложка.png', folder: 'Галерея/шаржи' }
    ];

    const allImagesByFolder = {};

    function addImages(folder, files) {
        allImagesByFolder[folder] = files.map(f => folder + '/' + f);
    }

    addImages('Галерея/Видео', [
        'Видео шапка.png', 'Шаржи.mp4', 'Омлет для мамы.mp4',
        'Люкс ролик.mp4', 'Жемчуг.mp4', 'Маришка зимой.mov'
    ]);

    addImages('Галерея/Картинки', [
        '882f20f23151d4e5a62669add1e0344a_ac4aac14-514b-4d3d-bbdb-4985efa3919a_500.jpg',
        'cc5296b00acae7e95ee3061baf889779_a301332a-2aee-497f-be98-e0e22254c51d_500.jpg',
        'Войлочные игрушки.png', 'Гринч1.png',
        'Катя за работой.png', 'Квартира мемчты.png',
        'конкурс.jpg', 'Кот и елка.jpg', 'Кот и краб.png',
        'мама.png', 'мапа1.jpg', 'мася.jpg', 'Морской котик.jpg',
        'Наклейка с лицами.png', 'План на лето.jpeg',
        'Соня НГ.png', 'Статуэтка 1.jpg', 'Тень от крыши.jpg',
        'Улиткотик.jpg', 'я за работой.png', 'Я и моя копия.png'
    ]);

    addImages('Галерея/Инфографика', [
        'Серьги с короной 2.png', 'Сапожки.jpeg',
        'Лара 3.jpg', 'Лара 1.jpg', 'Люкс.png',
        'Серьги с агатом.png', 'Серьги с агатом НГ.png',
        'Браслет с аметистом.png'
    ]);

    addImages('Галерея/Истории', []);

    addImages('Галерея/Фото', [
        '2.png', '3.png', '4.jpeg', '5.jpg',
        '6.png', '7.png', '8.jpg', '9.jpeg', '10.png',
        '11.png', '12.png', '13.jpeg', '14.jpg', '15.png'
    ]);

    addImages('Галерея/Товары', [
        'b7ceba51719e4ca707cf0b9c7b484d79_banana_image_343708038_1a567a7f_1761930971 — копия.png',
        'Бомбочка для ванны зайка.png', 'Бомбочка для ванны пони.png',
        'Браслет с амазонитом.png', 'Мыло мандарин.png',
        'Серьги 2.jpg', 'Серьги Лизардит.jpg', 'Серьги флюорит листики.png',
        'Чемодан.png', 'Чокер и браслет.jpg', 'Шапка.jpeg',
        'Шарф.png', 'швабра.jpg', 'Шпапка и снуд.jpg'
    ]);

    addImages('Галерея/Открытки', [
        'День космонавтики 2.jpg',
        'ДР 45.jpeg', 'Маруся 5.png', 'Соня др.jpg',
        'НГ открытка 50-70х годов.png', 'Соня НГ.jpg'
    ]);

    addImages('Галерея/Песни', [
        'Баба Яга на удаленке.mp3', 'Единорог на поляне.mp3',
        'Лунный единорог 2.mp3', 'Лунный единорог.mp3',
        'Семья единорогов на катке.mp3', 'Семья на катке 2.mp3'
    ]);

    addImages('Галерея/шаржи', [
        'Катя 1.png', 'Катя 3.png', 'Катя 4.png',
        'Кубизм.png', 'Машуня.jpg', 'Парочка.jpg'
    ]);

    const minimalGrid = document.getElementById('minimalGrid');
    if (minimalGrid) {
        const divider = `
            <div class="portfolio-minimal__divider">
                <span class="portfolio-minimal__divider-dot"></span>
                <span class="portfolio-minimal__divider-line"></span>
                <span class="portfolio-minimal__divider-diamond"></span>
                <span class="portfolio-minimal__divider-line"></span>
                <span class="portfolio-minimal__divider-dot"></span>
            </div>
        `;
        categories.forEach((cat, i) => {
            const card = document.createElement('div');
            const isCenter = cat.id === 'photo';
            card.className = `portfolio-minimal__card ${isCenter ? 'portfolio-minimal__card--center' : ''}`;

            const allImgs = allImagesByFolder[cat.folder] || [];
            const imgFiles = allImgs.filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f));

            let galleryHtml = '';
            if (imgFiles.length > 0) {
                const items = imgFiles.slice(0, 6).map(src =>
                    `<div class="portfolio-minimal__gallery-item"><img src="${src}" alt="" loading="lazy"></div>`
                ).join('');
                galleryHtml = `
                    <div class="portfolio-minimal__gallery">
                        <button class="portfolio-minimal__gallery-btn portfolio-minimal__gallery-btn--prev">‹</button>
                        <div class="portfolio-minimal__gallery-track">${items}</div>
                        <button class="portfolio-minimal__gallery-btn portfolio-minimal__gallery-btn--next">›</button>
                    </div>
                `;
            }

            card.innerHTML = `
                <img class="portfolio-minimal__cover" src="${cat.cover}" alt="${cat.title}" loading="lazy">
                ${galleryHtml}
                <div class="portfolio-minimal__content">
                    <span class="portfolio-minimal__title">${cat.title}</span>
                    ${divider}
                </div>
            `;

            const prevBtn = card.querySelector('.portfolio-minimal__gallery-btn--prev');
            const nextBtn = card.querySelector('.portfolio-minimal__gallery-btn--next');
            const track = card.querySelector('.portfolio-minimal__gallery-track');

            if (prevBtn && track) {
                prevBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (track.scrollLeft <= 0) {
                        track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
                    } else {
                        track.scrollBy({ left: -300, behavior: 'smooth' });
                    }
                });
            }
            if (nextBtn && track) {
                nextBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 10) {
                        track.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                        track.scrollBy({ left: 300, behavior: 'smooth' });
                    }
                });
            }

            card.addEventListener('click', () => openCategory(cat));
            minimalGrid.appendChild(card);
        });
    }

    // ========== CATEGORY MODAL ==========

    const modal = document.getElementById('categoryModal');
    const modalTitle = document.getElementById('modalTitle');
    const galleryRows = document.getElementById('galleryRows');
    let currentImages = [];
    let currentLightboxIndex = 0;

    function openCategory(cat) {
        modalTitle.textContent = cat.title;
        const allImgs = allImagesByFolder[cat.folder] || [];
        currentImages = allImgs.filter(f => /\.(jpg|jpeg|png|gif|webp|mp4|mov)$/i.test(f));
        buildGallery();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCategory() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function buildGallery() {
        galleryRows.innerHTML = '';
        if (currentImages.length === 0) {
            galleryRows.innerHTML = '<p style="text-align:center;color:var(--text-light);padding:40px;">Пока нет изображений</p>';
            return;
        }
        const row = document.createElement('div');
        row.className = 'category-gallery__row category-gallery__row--infinite';
        // Duplicate items for infinite scroll
        const allItems = [...currentImages, ...currentImages];
        allItems.forEach(src => {
            const item = document.createElement('div');
            const isPortrait = /Соня|Люкс|Лара|Серьги|Наклейка|Статуэтка|Кудряшки/i.test(src);
            const isVideo = /\.(mp4|mov)$/i.test(src);
            item.className = `category-gallery__item ${isPortrait ? 'category-gallery__item--portrait' : 'category-gallery__item--landscape'}`;
            if (isVideo) {
                item.innerHTML = `<video src="${src}" muted loop playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;"></video>`;
                item.addEventListener('mouseenter', () => item.querySelector('video')?.play());
                item.addEventListener('mouseleave', () => { const v = item.querySelector('video'); if(v){v.pause();v.currentTime=0;} });
            } else {
                item.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
            }
            item.addEventListener('click', () => {
                if (!isVideo) openLightbox(src);
            });
            row.appendChild(item);
        });
        galleryRows.appendChild(row);
    }

    document.getElementById('modalBack')?.addEventListener('click', closeCategory);
    document.getElementById('modalClose')?.addEventListener('click', closeCategory);

    const scrollAmount = 380;

    document.getElementById('galleryPrev')?.addEventListener('click', () => {
        const rows = galleryRows.querySelectorAll('.category-gallery__row');
        rows.forEach(row => {
            if (row.scrollLeft <= 0) {
                row.scrollTo({ left: row.scrollWidth, behavior: 'smooth' });
            } else {
                row.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            }
        });
    });

    document.getElementById('galleryNext')?.addEventListener('click', () => {
        const rows = galleryRows.querySelectorAll('.category-gallery__row');
        rows.forEach(row => {
            if (row.scrollLeft >= row.scrollWidth - row.clientWidth - 10) {
                row.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                row.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        });
    });

    // ========== LIGHTBOX ==========

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');

    function openLightbox(src) {
        currentLightboxIndex = currentImages.indexOf(src);
        lightboxImg.src = src;
        lightbox.classList.add('active');
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
    }

    function navigateLightbox(dir) {
        const imgs = currentImages.filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f));
        currentLightboxIndex = (currentLightboxIndex + dir + imgs.length) % imgs.length;
        lightboxImg.src = imgs[currentLightboxIndex];
    }

    document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev')?.addEventListener('click', () => navigateLightbox(-1));
    document.getElementById('lightboxNext')?.addEventListener('click', () => navigateLightbox(1));
    lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (lightbox?.classList.contains('active')) closeLightbox();
            else if (modal?.classList.contains('active')) closeCategory();
        }
        if (lightbox?.classList.contains('active')) {
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });

    // Form handling
    const form = document.getElementById('contactForm');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Спасибо за обращение! Я свяжусь с вами в ближайшее время.');
        form.reset();
    });

    // Scroll reveal animation
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section, .features, .hero__content').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // Floating menu toggle
    const fabToggle = document.getElementById('contactBtn');
    const floatingMenu = document.getElementById('contactPopup');

    fabToggle?.addEventListener('click', () => {
        const isOpen = floatingMenu?.classList.toggle('active');
        fabToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.floating')) {
            floatingMenu?.classList.remove('active');
            fabToggle?.setAttribute('aria-expanded', 'false');
        }
    });

    // Objections accordion
    document.querySelectorAll('.objections__item').forEach(item => {
        const btn = item.querySelector('.objections__question');
        btn?.addEventListener('click', () => {
            const wasOpen = item.dataset.open === 'true';
            document.querySelectorAll('.objections__item').forEach(i => i.dataset.open = 'false');
            if (!wasOpen) item.dataset.open = 'true';
        });
    });

});
