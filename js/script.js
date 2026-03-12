// script.js - Funcionalidad actualizada para Sonora Bella Cuba

document.addEventListener('DOMContentLoaded', function() {

    // 1. Menú hamburguesa para móviles
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Navegación suave para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 3. Botón de Volver Arriba
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. Carrusel de Imágenes
    const carouselSlide = document.querySelector('.carousel-slide');
    const carouselImages = document.querySelectorAll('.carousel-img');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const dotsContainer = document.querySelector('.carousel-dots');

    if (carouselSlide && carouselImages.length > 0) {
        let counter = 0;
        const size = carouselImages[0].clientWidth;
        const totalImages = carouselImages.length;

        // Crear dots
        for (let i = 0; i < totalImages; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                moveToSlide(i);
            });
            dotsContainer.appendChild(dot);
        }

        const dots = document.querySelectorAll('.dot');

        // Mover a la diapositiva correspondiente
        function moveToSlide(index) {
            counter = index;
            carouselSlide.style.transition = 'transform 0.5s ease-in-out';
            carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
            updateDots();
        }

        // Actualizar dots activos
        function updateDots() {
            dots.forEach((dot, idx) => {
                if (idx === counter) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        // Botón siguiente
        nextBtn.addEventListener('click', () => {
            if (counter >= totalImages - 1) {
                counter = 0; // Vuelve al inicio
            } else {
                counter++;
            }
            moveToSlide(counter);
        });

        // Botón anterior
        prevBtn.addEventListener('click', () => {
            if (counter <= 0) {
                counter = totalImages - 1; // Va al final
            } else {
                counter--;
            }
            moveToSlide(counter);
        });

        // Auto-play del carrusel (opcional)
        let autoPlay = setInterval(() => {
            if (counter >= totalImages - 1) {
                counter = 0;
            } else {
                counter++;
            }
            moveToSlide(counter);
        }, 5000); // Cambia cada 5 segundos

        // Detener auto-play al pasar el mouse
        carouselSlide.addEventListener('mouseenter', () => {
            clearInterval(autoPlay);
        });

        carouselSlide.addEventListener('mouseleave', () => {
            autoPlay = setInterval(() => {
                if (counter >= totalImages - 1) {
                    counter = 0;
                } else {
                    counter++;
                }
                moveToSlide(counter);
            }, 5000);
        });

        // Ajustar tamaño si la ventana cambia
        window.addEventListener('resize', () => {
            const newSize = carouselImages[0].clientWidth;
            carouselSlide.style.transition = 'none';
            carouselSlide.style.transform = 'translateX(' + (-newSize * counter) + 'px)';
        });
    }

    // 5. Actualizar año actual en el footer
    const currentYear = document.getElementById('current-year');
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    console.log('Página de Sonora Bella Cuba cargada correctamente');
});