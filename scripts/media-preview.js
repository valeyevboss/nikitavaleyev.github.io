document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('logo-modal');
    const modalImg = document.getElementById('logo-modal-img');
    const modalCaption = document.getElementById('logo-modal-caption');
    const closeBtn = document.getElementById('logo-modal-close');

    if (!modal || !modalImg || !closeBtn) return;

    const openMediaModal = (src, title, largeView = false) => {
        if (!src) return;
        modal.classList.toggle('is-media-large', largeView);
        modalImg.src = src;
        modalImg.alt = title;
        if (modalCaption) modalCaption.textContent = title;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
    };

    const closeMediaModal = () => {
        modal.classList.remove('is-open');
        modal.classList.remove('is-media-large');
        modal.setAttribute('aria-hidden', 'true');
        modalImg.src = '';
    };

    // Логотипы скриптов (квадратный компактный просмотр)
    document.querySelectorAll('.script-icon-box').forEach((box) => {
        box.addEventListener('click', () => {
            const img = box.querySelector('.script-logo');
            if (!img) return;
            openMediaModal(img.src, img.alt || 'Логотип скрипта', false);
        });
    });

    // Любые карточки/кнопки/картинки с data-media (сертификаты, скрины, фото)
    document.querySelectorAll('.media-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const imgInside = trigger.querySelector('img');
            const src = trigger.dataset.media || (imgInside && imgInside.src);
            const title = trigger.dataset.caption || (imgInside && imgInside.alt) || 'Изображение';
            const largeView = trigger.dataset.type !== 'logo';
            openMediaModal(src, title, largeView);
        });
    });

    closeBtn.addEventListener('click', closeMediaModal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeMediaModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            closeMediaModal();
        }
    });
});