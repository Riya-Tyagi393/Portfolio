// ==========================================================================
// Mobile Menu Toggle
// ==========================================================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuIcon = document.querySelector('.mobile-menu-btn i');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
    mobileMenu.classList.toggle('active');
    
    if (mobileMenu.classList.contains('active')) {
        mobileMenuIcon.classList.remove('ph-list');
        mobileMenuIcon.classList.add('ph-x');
    } else {
        mobileMenuIcon.classList.remove('ph-x');
        mobileMenuIcon.classList.add('ph-list');
    }
}

mobileMenuBtn.addEventListener('click', toggleMenu);

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// ==========================================================================
// Sticky Navbar & Active Link
// ==========================================================================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section, header');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ==========================================================================
// Scroll Reveal Animations
// ==========================================================================
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Initial trigger for elements already in view on load
setTimeout(() => {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('active');
            revealObserver.unobserve(el);
        }
    });
}, 100);

// ==========================================================================
// Expandable Experience Cards
// ==========================================================================
const toggleBtns = document.querySelectorAll('.toggle-btn');

toggleBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const expandedContent = this.parentElement.nextElementSibling;
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        
        // Toggle the ARIA attribute
        this.setAttribute('aria-expanded', !isExpanded);
        
        // Toggle class to show/hide content
        if (!isExpanded) {
            expandedContent.classList.add('show');
        } else {
            expandedContent.classList.remove('show');
        }
    });
});

// ==========================================================================
// Horizontal Timeline Mouse Wheel Scroll
// ==========================================================================
const timelineWrapper = document.querySelector('.horizontal-timeline-wrapper');
if (timelineWrapper) {
    timelineWrapper.addEventListener('wheel', (evt) => {
        // Only override vertical scroll if the user is hovering over the timeline
        // and scrolling down/up to move right/left
        if (evt.deltaY !== 0) {
            evt.preventDefault();
            timelineWrapper.scrollLeft += evt.deltaY;
        }
    });
}
