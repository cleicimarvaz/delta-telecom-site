/**
 * Função para configurar o menu mobile (hambúrguer).
 */
function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const isExpanded = mainNav.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });
    }
}

/**
 * Função para a animação de fade-in da secção Hero.
 */
function setupHeroAnimation() {
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        setTimeout(() => {
            heroSection.style.opacity = '1';
        }, 100);
    }
}

/**
 * Função para configurar o acordeão da secção de FAQ.
 */
function setupFaqAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    if (faqQuestions.length > 0) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const parentItem = question.parentElement;
                parentItem.classList.toggle('active');
            });
        });
    }
}

/**
 * Função para configurar as animações de elementos ao rolar a página.
 */
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
}

/**
 * Função para configurar o destaque de foco nos cartões de plano para acessibilidade.
 */
function setupPlanCardFocus() {
    const planCards = document.querySelectorAll('.plan-card');
    planCards.forEach(card => {
        card.addEventListener('focusin', () => card.classList.add('focused'));
        card.addEventListener('focusout', () => card.classList.remove('focused'));
    });
}

/**
 * Função para configurar o Hub de Ferramentas flutuante.
 */
function setupFloatingHub() {
    const hubContainer = document.getElementById('floating-hub');
    const hubToggle = document.getElementById('hub-toggle');
    const backToTopBtn = document.getElementById('back-to-top-hub-btn');

    if (hubContainer && hubToggle) {
        hubToggle.addEventListener('click', () => {
            hubContainer.classList.toggle('active');
            const isExpanded = hubContainer.classList.contains('active');
            hubToggle.setAttribute('aria-expanded', isExpanded);
        });
        
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                hubContainer.classList.remove('active');
                hubToggle.setAttribute('aria-expanded', 'false');
            });
        }
    }
}

/**
 * Função para configurar o seletor e o carrossel de planos. (ATUALIZADA)
 */
function setupPlanCarousel() {
    const planCarousel = document.querySelector('.plan-carousel');
    if (!planCarousel) return;

    const track = planCarousel.querySelector('.carousel-track');
    const prevButton = planCarousel.querySelector('.prev-btn');
    const nextButton = planCarousel.querySelector('.next-btn');
    const selectorButtons = document.querySelectorAll('.selector-btn');

    let currentIndex = 0;
    const itemsPerView = 4; // Quantos itens são visíveis de uma vez
    let totalVisibleItems = 0;

    function updateCarousel() {
        const visibleCards = Array.from(track.children).filter(card => card.style.display !== 'none');
        totalVisibleItems = visibleCards.length;

        if (totalVisibleItems === 0) return;

        const cardWidth = visibleCards[0].offsetWidth;
        const margin = parseInt(window.getComputedStyle(visibleCards[0]).marginRight) * 2;
        const moveDistance = cardWidth + margin; // Distância de um cartão

        if (currentIndex > totalVisibleItems - itemsPerView) {
            currentIndex = totalVisibleItems - itemsPerView;
        }
        if (currentIndex < 0) {
            currentIndex = 0;
        }

        track.style.transform = `translateX(-${currentIndex * moveDistance}px)`;
        
        prevButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex >= totalVisibleItems - itemsPerView;
    }

    function showPlans(planType) {
        const allCards = track.querySelectorAll('.plan-card');
        
        allCards.forEach(card => {
            if (card.classList.contains(planType)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
        
        currentIndex = 0; // Reseta o carrossel ao trocar de tipo
        updateCarousel();
    }

    nextButton.addEventListener('click', () => {
        if (currentIndex < totalVisibleItems - itemsPerView) {
            currentIndex++;
            updateCarousel();
        }
    });

    prevButton.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    selectorButtons.forEach(button => {
        button.addEventListener('click', () => {
            selectorButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const planTypeToShow = button.dataset.plan;
            showPlans(planTypeToShow);
        });
    });

    // Inicialização
    showPlans('com-wifi');
    window.addEventListener('resize', () => {
        const oldTransition = track.style.transition;
        track.style.transition = 'none';
        updateCarousel();
        track.offsetHeight; 
        track.style.transition = oldTransition;
    });
}


// Evento que dispara todas as funções quando o DOM está pronto.
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupHeroAnimation();
    setupFaqAccordion();
    setupScrollAnimations();
    setupPlanCardFocus();
    setupFloatingHub();
    setupPlanCarousel(); // Substitui a função antiga do seletor
});

