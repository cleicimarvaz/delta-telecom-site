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
        // Garante que a opacidade inicial seja 0 antes de aplicar a transição
        //heroSection.style.opacity = '0'; // Removido pois já está no CSS
        setTimeout(() => {
            heroSection.style.opacity = '1';
        }, 100); // Pequeno atraso para garantir que a transição ocorra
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
                const parentItem = question.closest('.faq-item'); // Mais robusto que parentElement
                if (parentItem) {
                    parentItem.classList.toggle('active');
                }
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
            threshold: 0.15 // Inicia a animação quando 15% do elemento está visível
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
        // Abre e fecha o menu do hub
        hubToggle.addEventListener('click', () => {
            hubContainer.classList.toggle('active');
            const isExpanded = hubContainer.classList.contains('active');
            hubToggle.setAttribute('aria-expanded', isExpanded);
        });
        
        // Funcionalidade de voltar ao topo
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth' // Rolagem suave
                });
                // Fecha o menu após o clique
                hubContainer.classList.remove('active');
                hubToggle.setAttribute('aria-expanded', 'false');
            });
        }
    }
}

/**
 * Função para configurar o seletor e o carrossel de planos responsivo com swipe.
 */
function setupPlanCarousel() {
    const planCarousel = document.querySelector('.plan-carousel');
    if (!planCarousel) return; // Sai se o carrossel não existir

    const trackContainer = planCarousel.querySelector('.carousel-track-container');
    const track = planCarousel.querySelector('.carousel-track');
    const prevButton = planCarousel.querySelector('.prev-btn');
    const nextButton = planCarousel.querySelector('.next-btn');
    const selectorButtons = document.querySelectorAll('.selector-btn');

    let currentPlanType = 'com-wifi'; // Guarda o tipo de plano ativo

    // --- Lógica de Swipe (Toque e Rato) ---
    let isDragging = false, startX, currentScrollLeft;

    const dragStart = (e) => {
        isDragging = true;
        trackContainer.classList.add('grabbing'); // Feedback visual
        startX = e.type.includes('mouse') ? e.pageX : e.touches[0].pageX;
        currentScrollLeft = trackContainer.scrollLeft;
        // Previne seleção de texto durante o arraste
        e.preventDefault(); 
    };

    const dragging = (e) => {
        if (!isDragging) return;
        const x = e.type.includes('mouse') ? e.pageX : e.touches[0].pageX;
        const walk = (x - startX) * 1.5; // Ajuste a sensibilidade se necessário
        trackContainer.scrollLeft = currentScrollLeft - walk;
    };

    const dragStop = () => {
        if (!isDragging) return;
        isDragging = false;
        trackContainer.classList.remove('grabbing');
        updateButtonState(); // Atualiza os botões após o arraste
    };

    // Adiciona os eventos de swipe/drag ao container do track
    trackContainer.addEventListener('mousedown', dragStart);
    trackContainer.addEventListener('touchstart', dragStart, { passive: true }); // passive:true para melhor performance no mobile

    trackContainer.addEventListener('mousemove', dragging);
    trackContainer.addEventListener('touchmove', dragging, { passive: true });

    // Adiciona eventos de parada ao document para capturar mesmo se o cursor sair do track
    document.addEventListener('mouseup', dragStop);
    document.addEventListener('touchend', dragStop);
    trackContainer.addEventListener('mouseleave', dragStop);


    // Função para atualizar o estado (ativado/desativado) dos botões de seta
    function updateButtonState() {
        // Pequeno atraso para garantir que o scrollLeft foi atualizado após swipe
        setTimeout(() => {
            const scrollLeft = trackContainer.scrollLeft;
            const maxScrollLeft = trackContainer.scrollWidth - trackContainer.clientWidth;
            
            prevButton.disabled = scrollLeft <= 0;
            // Considera uma pequena tolerância para o fim do scroll
            nextButton.disabled = scrollLeft >= maxScrollLeft - 1; 
        }, 100);
    }
    
    // Função para mover o carrossel usando as setas
    function moveCarousel(direction) {
        const visibleCards = getVisibleCards();
        if (visibleCards.length === 0) return; // Não faz nada se não houver cartões visíveis
        
        // Calcula a largura de um cartão visível + margem
        const cardStyle = window.getComputedStyle(visibleCards[0]);
        const cardWidth = visibleCards[0].offsetWidth;
        const cardMargin = parseFloat(cardStyle.marginLeft) + parseFloat(cardStyle.marginRight);
        const scrollAmount = (cardWidth + cardMargin) * direction; // Move um cartão de cada vez

        trackContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        
        // Atualiza o estado dos botões após a animação de scroll
        // O evento 'scrollend' seria ideal, mas não é universalmente suportado
        // Usamos um timeout como fallback
        setTimeout(updateButtonState, 550); // Tempo ligeiramente maior que a transição CSS
    }
    
    // Adiciona eventos de clique aos botões de seta
    nextButton.addEventListener('click', () => moveCarousel(1));
    prevButton.addEventListener('click', () => moveCarousel(-1));

    // Função auxiliar para obter os cartões atualmente visíveis
    function getVisibleCards() {
        return Array.from(track.querySelectorAll(`.plan-card.${currentPlanType}`));
    }

    // Função para mostrar/esconder planos baseado no tipo selecionado
    function showPlans(planType) {
        currentPlanType = planType; // Atualiza o tipo de plano ativo
        const allCards = track.querySelectorAll('.plan-card');
        
        allCards.forEach(card => {
            // Usa 'flex' pois era o display original dos cartões
            card.style.display = card.classList.contains(planType) ? 'flex' : 'none';
        });
        
        // Reseta a posição do scroll para o início
        trackContainer.scrollTo({ left: 0, behavior: 'instant' }); 
        
        // Atualiza o estado dos botões imediatamente
        updateButtonState();
    }

    // Adiciona eventos de clique aos botões seletores (Com/Sem Wi-Fi)
    selectorButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Atualiza a aparência dos botões seletores
            selectorButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Mostra os planos correspondentes
            const planTypeToShow = button.dataset.plan;
            showPlans(planTypeToShow);
        });
    });

    // Inicialização: Mostra os planos 'com-wifi' por defeito
    showPlans('com-wifi'); 
    
    // Adiciona um ouvinte para reajustar o carrossel se a janela for redimensionada
    window.addEventListener('resize', () => {
        // Simplesmente re-mostra os planos atuais para recalcular
        showPlans(currentPlanType);
    });

    // Adiciona um ouvinte de scroll no container para atualizar os botões durante o swipe
    trackContainer.addEventListener('scroll', updateButtonState);
}


// --- Evento Principal ---
// Dispara todas as funções de configuração quando o DOM (estrutura HTML) está pronto.
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupHeroAnimation();
    setupFaqAccordion();
    setupScrollAnimations();
    setupPlanCardFocus();
    setupFloatingHub();
    setupPlanCarousel(); // Função que agora inclui o seletor e o carrossel
});

