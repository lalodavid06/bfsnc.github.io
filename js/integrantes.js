// js/integrantes.js - Funcionalidad específica para la página de integrantes

document.addEventListener('DOMContentLoaded', function() {

    // 1. Filtrado de integrantes por categoría
    const filterButtons = document.querySelectorAll('.filter-btn');
    const integranteCards = document.querySelectorAll('.integrante-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Mostrar/ocultar tarjetas según el filtro
            integranteCards.forEach((card, index) => {
                if (filter === 'all') {
                    card.style.display = 'grid';
                    // Animación de aparición
                    card.style.animation = 'none';
                    card.offsetHeight; // Forzar reflow
                    card.style.animation = 'fadeInCard 0.5s ease forwards';
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filter) {
                        card.style.display = 'grid';
                        card.style.animation = 'none';
                        card.offsetHeight;
                        card.style.animation = 'fadeInCard 0.5s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // 2. Animación de entrada para las tarjetas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInCard {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .integrante-card {
            animation: fadeInCard 0.6s ease forwards;
        }
    `;
    document.head.appendChild(style);

    // 3. Observador de intersección para animar las tarjetas al hacer scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInCard 0.6s ease forwards';
            }
        });
    }, observerOptions);

    integranteCards.forEach(card => {
        observer.observe(card);
    });

    console.log('Página de integrantes cargada correctamente');
});