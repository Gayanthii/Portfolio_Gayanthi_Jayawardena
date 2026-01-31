/* ============================= Scroll Section Active Link ============================= */

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            document
                .querySelector('header nav a[href*="' + id + '"]')
                .classList.add('active');
        }
    });

    /* ============================= Sticky Navbar ============================= */
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
};

/* ============================= Scroll Reveal ============================= */

ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

// Reveal from top
ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });

// Reveal from bottom
ScrollReveal().reveal('.home-img, .services-container, .skills-container, .projects-container, .contact form', { 
    origin: 'bottom' 
});

// Reveal from left
ScrollReveal().reveal('.home-content h1, .home-content h3, .about-img', { 
    origin: 'left' 
});

// Reveal from right
ScrollReveal().reveal('.home-content p, .social-media, .about-content', { 
    origin: 'right' 
});

// Reveal individual service boxes with delay
ScrollReveal().reveal('.services-box', { 
    origin: 'bottom',
    interval: 200
});

// Reveal individual skill boxes with delay
ScrollReveal().reveal('.skill-box', { 
    origin: 'bottom',
    interval: 200
});

// Reveal individual project boxes with delay
ScrollReveal().reveal('.project-box', { 
    origin: 'bottom',
    interval: 200
});

/* ============================= Smooth Scrolling for Navigation Links ============================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ============================= Form Validation ============================= */

const contactForm = document.querySelector('.contact form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const fullName = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const message = this.querySelector('textarea').value.trim();
        
        // Basic validation
        if (fullName === '' || email === '' || message === '') {
            alert('Please fill in all required fields!');
            return;
        }
        
        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address!');
            return;
        }
        
        // If validation passes
        alert('Message sent successfully! Thank you for contacting me.');
        this.reset();
    });
}

/* ============================= Add Fade-in Effect on Page Load ============================= */

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});