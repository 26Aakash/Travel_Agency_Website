// Wait for DOM and Window Load
window.addEventListener('load', () => {
    // Hide Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('fade-out');
    }, 500); // Slight delay for smooth effect
});

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       STICKY NAVBAR & BACK TO TOP BUTTON
       ========================================== */
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
            backToTop.classList.add('show');
        } else {
            navbar.classList.remove('sticky');
            backToTop.classList.remove('show');
        }
    });

    /* ==========================================
       MOBILE MENU TOGGLE
       ========================================== */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle icon between bars and X
            const icon = hamburger.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if (icon && icon.classList.contains('fa-xmark')) {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    });

    /* ==========================================
       SCROLL REVEAL ANIMATION
       ========================================== */
    const reveals = document.querySelectorAll('.reveal');

    function revealContent() {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealContent);
    // Trigger on load
    revealContent();

    /* ==========================================
       TESTIMONIAL SLIDER
       ========================================== */
    const wrapper = document.querySelector('.slider-wrapper');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    let sliderInterval;

    function updateSlider(index) {
        if (!wrapper) return;
        wrapper.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        if(dots[index]) dots[index].classList.add('active');
        currentIndex = index;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateSlider(index);
            resetInterval();
        });
    });

    function startInterval() {
        sliderInterval = setInterval(() => {
            let nextIndex = (currentIndex + 1) % dots.length;
            updateSlider(nextIndex);
        }, 5000);
    }

    function resetInterval() {
        clearInterval(sliderInterval);
        startInterval();
    }

    // Initialize auto slider if slider exists
    if(dots.length > 0) {
        startInterval();
    }

    /* ==========================================
       CONTACT FORM VALIDATION
       ========================================== */
    const form = document.getElementById('bookingForm');
    const formMessage = document.getElementById('form-message');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const topic = document.getElementById('topic');
            const message = document.getElementById('message');
            
            let isValid = true;

            // Reset previous errors
            document.querySelectorAll('.input-group').forEach(group => {
                group.classList.remove('error');
            });
            
            // Validate Name
            if (!name.value.trim()) {
                name.parentElement.classList.add('error');
                isValid = false;
            }
            
            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                email.parentElement.classList.add('error');
                isValid = false;
            }
            
            // Validate Topic
            if (!topic.value) {
                topic.parentElement.classList.add('error');
                isValid = false;
            }
            
            // Validate Message
            if (!message.value.trim()) {
                message.parentElement.classList.add('error');
                isValid = false;
            }
            
            // Success State
            if (isValid) {
                formMessage.textContent = 'Thank you! Your message has been sent successfully.';
                formMessage.className = 'success';
                form.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formMessage.className = 'hidden';
                }, 5000);
            }
        });
    }
});
