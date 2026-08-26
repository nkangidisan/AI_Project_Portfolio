// ========================================
// DOM Elements
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');
const animateElements = document.querySelectorAll('[data-animate]');
const skillBars = document.querySelectorAll('.skill-progress');

// ========================================
// Mobile Hamburger Menu Toggle
// ========================================
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ========================================
// Smooth Scroll for Nav Links
// ========================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Active Nav Link on Scroll
// ========================================
function setActiveNav() {
    const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

    document.querySelectorAll('section[id]').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveNav);

// ========================================
// Navbar Background on Scroll
// ========================================
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 15, 26, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 15, 26, 0.85)';
        navbar.style.boxShadow = 'none';
    }
}

window.addEventListener('scroll', handleNavbarScroll);

// ========================================
// Fade-In Animation on Scroll
// ========================================
function addFadeInClass() {
    animateElements.forEach(el => {
        el.classList.add('fade-in');
    });
}

function handleScrollAnimation() {
    const triggerBottom = window.innerHeight * 0.85;

    animateElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < triggerBottom) {
            el.classList.add('visible');
        }
    });
}

// Initialize fade-in classes and trigger check
addFadeInClass();
handleScrollAnimation();

window.addEventListener('scroll', handleScrollAnimation);

// ========================================
// Skill Bar Animation on Scroll
// ========================================
let skillsAnimated = false;

function animateSkillBars() {
    if (skillsAnimated) return;

    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const sectionTop = skillsSection.getBoundingClientRect().top;
    const triggerBottom = window.innerHeight * 0.8;

    if (sectionTop < triggerBottom) {
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%';
        });
        skillsAnimated = true;
    }
}

window.addEventListener('scroll', animateSkillBars);
// Also check on load in case skills section is already visible
animateSkillBars();

// ========================================
// Staggered Animation for Grid Items
// ========================================
function applyStagger() {
    const grids = document.querySelectorAll('.projects-grid, .skills-grid, .contact-links');
    grids.forEach(grid => {
        const items = grid.querySelectorAll('[data-animate]');
        items.forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.1}s`;
        });
    });
}

applyStagger();
