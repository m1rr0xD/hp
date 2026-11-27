
document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ
    ============================== */

    const envelope = document.getElementById('envelope');
    const modal = document.getElementById('photoModal');
    const closeModal = document.getElementById('closeModal');
    const continueButton = document.getElementById('continueButton');

    const hero = document.getElementById('hero');
    const greeting = document.getElementById('greeting');

    const wishButton = document.getElementById('wishButton');
    const wish = document.getElementById('wish');

    let envelopeOpened = false;
    let transitionStarted = false;

    let modalTimer = null;
    let modalCloseTimer = null;


    /* ==============================
       ОТКРЫТИЕ КОНВЕРТА
    ============================== */

    if (envelope) {
        envelope.addEventListener('click', () => {

            if (envelopeOpened || transitionStarted) return;

            envelopeOpened = true;

            envelope.classList.add('open');

            modalTimer = setTimeout(() => {

                if (!modal) return;

                modal.hidden = false;

                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        modal.classList.add('active');
                    });
                });

            }, 3500);
        });
    }


    /* ==============================
       ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
    ============================== */

    function hideModal() {

        if (!modal) return;

        modal.classList.remove('active');

        if (envelope) {
            envelope.classList.remove('open');
        }

        envelopeOpened = false;

        clearTimeout(modalCloseTimer);

        modalCloseTimer = setTimeout(() => {
            modal.hidden = true;
        }, 500);
    }


    if (closeModal) {
        closeModal.addEventListener('click', hideModal);
    }


    if (modal) {

        modal.addEventListener('click', (event) => {

            if (event.target === modal) {
                hideModal();
            }

        });

        const modalContent = modal.querySelector('.modal-content');

        if (modalContent) {
            modalContent.addEventListener('click', (event) => {
                event.stopPropagation();
            });
        }
    }


    /* ==============================
       ПЕРЕХОД НА ОСНОВНУЮ СТРАНИЦУ
    ============================== */

    if (continueButton) {

        continueButton.addEventListener('click', () => {

            if (transitionStarted) return;

            transitionStarted = true;

            clearTimeout(modalTimer);
            clearTimeout(modalCloseTimer);

            if (modal) {
                modal.classList.remove('active');
            }

            setTimeout(() => {

                if (modal) {
                    modal.hidden = true;
                }

                if (greeting) {
                    greeting.classList.add('visible');
                }

                if (hero) {

                    hero.classList.add('hide');

                    hero.addEventListener('transitionend', (event) => {

                        if (event.propertyName === 'opacity') {
                            hero.style.display = 'none';
                        }

                    }, { once: true });

                    setTimeout(() => {
                        hero.style.display = 'none';
                    }, 1000);
                }

                window.scrollTo({
                    top: 0,
                    behavior: 'instant'
                });

            }, 500);
        });
    }


    /* ==============================
       ПРОКРУТКА К ПОЖЕЛАНИЮ
    ============================== */

    if (wishButton && wish) {

        wishButton.addEventListener('click', () => {

            wish.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        });
    }


    /* ==============================
       ПЕЧАТЬ ТЕКСТА ПОЖЕЛАНИЯ
    ============================== */

    const typingElements = document.querySelectorAll('.typing-text');

    let typingStarted = false;

    function startTyping() {

        if (typingStarted) return;

        typingStarted = true;

        let elementIndex = 0;

        function typeNextElement() {

    if (elementIndex >= typingElements.length) {
        return;
    }

    const element = typingElements[elementIndex];
    const text = element.textContent.trim();

    // Показываем абзац только в момент начала печати
    element.classList.add('typing-active');
    element.textContent = '';

    let charIndex = 0;

    function typeCharacter() {

        if (charIndex < text.length) {

            element.textContent += text[charIndex];

            charIndex++;

            setTimeout(typeCharacter, 70);

        } else {

            elementIndex++;

            setTimeout(typeNextElement, 900);
        }
    }

    typeCharacter();
}

        typeNextElement();
    }


    /* ==============================
       ОТСЛЕЖИВАНИЕ ПРОКРУТКИ
    ============================== */

    if (typingElements.length > 0) {

        const typingObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    startTyping();

                    typingObserver.disconnect();
                }

            });

        }, {
            threshold: 0.5
        });

        typingObserver.observe(typingElements[0]);
    }

});
