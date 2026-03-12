// contrataciones.js - Funcionalidad específica para la página de contrataciones

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Acordeón para preguntas frecuentes
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const toggleIcon = this.querySelector('.faq-toggle i');
            
            // Cerrar otros items abiertos
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem && item.classList.contains('active')) {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer').style.maxHeight = '0';
                    item.querySelector('.faq-answer').style.padding = '0 25px';
                    item.querySelector('.faq-toggle i').style.transform = 'rotate(0deg)';
                }
            });
            
            // Alternar el item actual
            if (faqItem.classList.contains('active')) {
                faqItem.classList.remove('active');
                answer.style.maxHeight = '0';
                answer.style.padding = '0 25px';
                toggleIcon.style.transform = 'rotate(0deg)';
            } else {
                faqItem.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                answer.style.padding = '0 25px 20px';
                toggleIcon.style.transform = 'rotate(180deg)';
            }
        });
    });
    
    // 2. Copiar email al portapapeles
    const contactoEmail = document.querySelector('.contacto-email');
    if (contactoEmail) {
        contactoEmail.addEventListener('click', function() {
            const email = this.textContent.trim();
            navigator.clipboard.writeText(email).then(() => {
                // Mostrar mensaje de confirmación
                const originalText = this.textContent;
                this.textContent = '¡Email copiado al portapapeles!';
                this.style.color = 'var(--secondary-color)';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.color = 'var(--primary-color)';
                }, 2000);
            });
        });
    }
    
    // 3. Efecto de aparición al hacer scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Animación especial para los pasos del proceso
                if (entry.target.classList.contains('step')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    const animateElements = document.querySelectorAll('.benefit-card, .evento-card, .paquete-card, .incluye-card, .step, .faq-item, .contacto-card, .testimonio-card');
    animateElements.forEach(el => {
        // Configurar estado inicial para los pasos
        if (el.classList.contains('step')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        }
        
        observer.observe(el);
    });
    
    // 4. Scroll suave a la sección de contacto
    const contactButtons = document.querySelectorAll('a[href="#contacto"]');
    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#contacto') {
                e.preventDefault();
                const targetElement = document.getElementById('contacto');
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // 5. Resaltar el paquete destacado
    const destacadoCard = document.querySelector('.paquete-card.destacado');
    if (destacadoCard) {
        // Añadir animación sutil de pulso
        setInterval(() => {
            destacadoCard.style.boxShadow = '0 15px 30px rgba(231, 76, 60, 0.2)';
            setTimeout(() => {
                destacadoCard.style.boxShadow = 'var(--box-shadow)';
            }, 1000);
        }, 5000);
    }
    
    console.log('Página de contrataciones cargada correctamente');
});