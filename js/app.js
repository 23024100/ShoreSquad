
'use strict';

// ========== Mobile Navigation Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

// ========== Smooth Scroll Enhancement ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== Intersection Observer for Animations ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature cards and sections
const animatedElements = document.querySelectorAll('.feature-card, .section-title');
animatedElements.forEach(el => observer.observe(el));

// ========== Form Handling ==========
const joinForm = document.querySelector('.join-form');

if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = joinForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        // Basic validation
        if (email && email.includes('@')) {
            // Store in localStorage (for demo purposes)
            localStorage.setItem('shoresquad_email', email);
            
            // Show success message
            alert(`Thanks for joining ShoreSquad! We'll reach out to ${email} soon. 🌊`);
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// ========== Active Navigation Link Highlighting ==========
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ========== Performance: Debounce Scroll Events ==========
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

window.addEventListener('scroll', debounce(highlightNavigation));

// ========== Console Welcome Message ==========
console.log('%c🌊 Welcome to ShoreSquad! 🌊', 'color: #00A6B8; font-size: 20px; font-weight: bold;');
console.log('%cMaking waves for cleaner shores.', 'color: #06D6A0; font-size: 14px;');
