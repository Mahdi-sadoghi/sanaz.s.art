    // ========== Artwork Data ==========
        const artworks = [
            {
                title: "پرتره خاموش",
                category: "پرتره",
                src: "./img/img1.jpg"
            },
            {
                title: "چهره",
                category: "پرتره",
                src: "./img/img2.jpg"
            },
            {
                title: "سفارش پرتره",
                category: "پرتره",
                src: "./img/img3.jpg"
            },
            {
                title: "جزئیات چهره",
                category: "پرتره",
                src: "./img/img4.jpg"
            },
            {
                title: "سایه‌های عمیق",
                category: "پرتره",
                src: "./img/img5.jpg"
            },
            {
                title: "جزئیات چهره",
                category: "پرتره",
                src: "./img/img6.jpg"
            },
            {
                title: "رئالیسم فیگوراتیو با نورپردازی کیاروسکورو",
                category: "فیگوراتیو",
                src: "./img/img7.jpg"
            },
            {
                title: "ماهی در آب",
                category: "حیوانات",
                src: "./img/img8.jpg"
            }
        ];

        let currentIndex = 0;

        // ========== Welcome Animation ==========
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('welcome-screen').classList.add('hide');
                document.getElementById('navbar').classList.add('visible');
                document.getElementById('heroContent').classList.add('show');
            }, 2600);
        });

        // ========== Render Gallery ==========
        function renderGallery() {
            const grid = document.getElementById('galleryGrid');
            grid.innerHTML = artworks.map((art, index) => `
                <div class="gallery-item" data-index="${index}" onclick="openLightbox(${index})">
                    <img src="${art.src}" alt="${art.title}" loading="lazy">
                    <div class="gallery-overlay">
                        <h3>${art.title}</h3>
                        <span>${art.category}</span>
                    </div>
                </div>
            `).join('');
        }

        // ========== Lightbox ==========
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxTitle = document.getElementById('lightboxTitle');

        function openLightbox(index) {
            currentIndex = index;
            updateLightbox();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        function updateLightbox() {
            const art = artworks[currentIndex];
            lightboxImg.src = art.src;
            lightboxImg.alt = art.title;
            lightboxTitle.textContent = art.title + ' — ' + art.category;
        }

        function nextImage() {
            currentIndex = (currentIndex + 1) % artworks.length;
            updateLightbox();
        }

        function prevImage() {
            currentIndex = (currentIndex - 1 + artworks.length) % artworks.length;
            updateLightbox();
        }

        document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
        document.getElementById('lightboxBackdrop').addEventListener('click', closeLightbox);
        document.getElementById('lightboxNext').addEventListener('click', nextImage);
        document.getElementById('lightboxPrev').addEventListener('click', prevImage);

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') nextImage();
            if (e.key === 'ArrowRight') prevImage();
        });

        // ========== Mobile Menu ==========
        document.getElementById('menuToggle').addEventListener('click', () => {
            document.getElementById('navLinks').classList.toggle('open');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                document.getElementById('navLinks').classList.remove('open');
            });
        });

        // ========== Contact Form ==========
        function handleSubmit(e) {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'در حال ارسال...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'پیام ارسال شد ✓';
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    e.target.reset();
                }, 2000);
            }, 1200);
        }

        // ========== Init ==========
        renderGallery();