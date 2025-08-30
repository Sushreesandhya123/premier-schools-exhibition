        // Gallery Slider Controls
        const galleryDots = document.querySelectorAll('.gallery__dot');
        const galleryGrid = document.querySelector('.gallery__grid');
        let currentSlide = 0;
        let autoSlideInterval;

        function updateGallerySlide(index) {
            currentSlide = index;
            galleryDots.forEach((dot, i) => {
                dot.classList.toggle('gallery__dot--active', i === index);
                dot.setAttribute('aria-selected', i === index);
            });
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                currentSlide = (currentSlide + 1) % galleryDots.length;
                updateGallerySlide(currentSlide);
            }, 4000);
        }

        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }

        // Gallery dot controls
        galleryDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                updateGallerySlide(index);
                stopAutoSlide();
                setTimeout(startAutoSlide, 2000);
            });

            dot.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    updateGallerySlide(index);
                    stopAutoSlide();
                    setTimeout(startAutoSlide, 2000);
                }
            });
        });

        // Pause animation on hover
        const gallerySlider = document.querySelector('.gallery__slider');
        gallerySlider.addEventListener('mouseenter', stopAutoSlide);
        gallerySlider.addEventListener('mouseleave', startAutoSlide);

        // Features Slider
        const featuresTrack = document.getElementById('features-track');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const featureCards = document.querySelectorAll('.feature__card');
        
        let currentFeatureIndex = 0;
        const cardsPerView = window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 2 : 1;
        const maxIndex = Math.max(0, featureCards.length - cardsPerView);

        function updateFeaturesSlider() {
            const cardWidth = 280 + 30; // card width + gap
            const translateX = -currentFeatureIndex * cardWidth;
            featuresTrack.style.transform = `translateX(${translateX}px)`;
            
            prevBtn.disabled = currentFeatureIndex === 0;
            nextBtn.disabled = currentFeatureIndex >= maxIndex;
        }

        prevBtn.addEventListener('click', () => {
            if (currentFeatureIndex > 0) {
                currentFeatureIndex--;
                updateFeaturesSlider();
            }
        });

        nextBtn.addEventListener('click', () => {
            if (currentFeatureIndex < maxIndex) {
                currentFeatureIndex++;
                updateFeaturesSlider();
            }
        });

        // Keyboard navigation for features
        featuresTrack.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextBtn.click();
            }
        });

        // Form handling
        const enquiryForm = document.querySelector('.enquiry-form__form');
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            const inputs = e.target.querySelectorAll('input[required], select[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                } else {
                    input.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                }
            });
            
            if (isValid) {
                alert('Thank you for your enquiry! We will contact you soon.');
                e.target.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.animate-in').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        // Touch/Swipe support for mobile
        let touchStartX = 0;
        let touchStartY = 0;

        featuresTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        });

        featuresTrack.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            const diffX = touchStartX - touchEndX;
            const diffY = touchStartY - touchEndY;

            // Only process horizontal swipes
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    nextBtn.click();
                } else {
                    prevBtn.click();
                }
            }
        });

        // Initialize sliders
        startAutoSlide();
        updateFeaturesSlider();

        // Handle window resize
        window.addEventListener('resize', () => {
            const newCardsPerView = window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 2 : 1;
            if (newCardsPerView !== cardsPerView) {
                location.reload(); // Simple way to handle responsive changes
            }
        });

        // Accessibility: announce slider changes to screen readers
        const announceSlideChange = (message) => {
            const announcement = document.createElement('div');
            announcement.setAttribute('aria-live', 'polite');
            announcement.setAttribute('aria-atomic', 'true');
            announcement.className = 'sr-only';
            announcement.textContent = message;
            document.body.appendChild(announcement);
            setTimeout(() => document.body.removeChild(announcement), 1000);
        };

        // Enhanced keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                // Ensure focus indicators are visible
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });