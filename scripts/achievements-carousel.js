document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.achievements-carousel');
    const track = document.querySelector('.achievements-track');
    const slides = document.querySelectorAll('.achievement-slide');
    const dotsContainer = document.querySelector('.achievements-dots');

    if (!carousel || !track || slides.length <= 1 || !dotsContainer) return;

    let currentIndex = 0;
    let autoSlideTimer = null;
    const INTERVAL_MS = 4500;

    // Создаём точки под каждый слайд
    const dots = Array.from(slides).map((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'achievement-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Достижение ${index + 1}`);
        dot.addEventListener('click', () => {
            goToSlide(index);
            restartAutoSlide();
        });
        dotsContainer.appendChild(dot);
        return dot;
    });

    const updateCarousel = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, idx) => {
            const isActive = idx === currentIndex;
            dot.classList.toggle('is-active', isActive);
            dot.setAttribute('aria-selected', String(isActive));
        });
    };

    const goToSlide = (index) => {
        currentIndex = (index + slides.length) % slides.length;
        updateCarousel();
    };

    const nextSlide = () => {
        goToSlide(currentIndex + 1);
    };

    const startAutoSlide = () => {
        stopAutoSlide();
        autoSlideTimer = setInterval(nextSlide, INTERVAL_MS);
    };

    const stopAutoSlide = () => {
        if (autoSlideTimer) {
            clearInterval(autoSlideTimer);
            autoSlideTimer = null;
        }
    };

    const restartAutoSlide = () => {
        startAutoSlide();
    };

    // Пауза при наведении или фокусе
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
    carousel.addEventListener('focusin', stopAutoSlide);
    carousel.addEventListener('focusout', startAutoSlide);

    // Свайп на мобильных устройствах
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
        stopAutoSlide();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 45) {
            goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        }
        startAutoSlide();
    }, { passive: true });

    updateCarousel();
    startAutoSlide();
});