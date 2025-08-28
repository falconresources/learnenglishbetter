// Navigation functionality
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinksContainer = document.getElementById('navLinks');
const header = document.getElementById('header');
const progressBar = document.getElementById('progressBar');
const scrollTopBtn = document.getElementById('scrollTopBtn');

// Show section function
function showSection(sectionId) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Update navigation
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Close mobile menu
    navLinksContainer.classList.remove('active');
}

// Navigation click handlers
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('data-section');
        showSection(sectionId);
    });
});

// CTA button handlers
document.querySelectorAll('.btn[data-section]').forEach(btn => {
    btn.addEventListener('click', () => {
        const sectionId = btn.getAttribute('data-section');
        showSection(sectionId);
    });
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
});

// Module card interactions
document.querySelectorAll('.module-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        
        const moduleNumber = card.getAttribute('data-module');
        const moduleDetails = document.getElementById(`module${moduleNumber}`);
        const isExpanded = card.classList.contains('expanded');
        
        // Close all module details
        document.querySelectorAll('.module-card').forEach(c => {
            c.classList.remove('expanded');
        });
        document.querySelectorAll('.module-details').forEach(d => {
            d.classList.remove('active');
        });
        
        // Toggle current module
        if (!isExpanded) {
            card.classList.add('expanded');
            moduleDetails.classList.add('active');
        }
    });

    // Keyboard navigation
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.click();
        }
    });

    // Make cards focusable
    card.setAttribute('tabindex', '0');
});

// Scroll effects
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = (scrollTop / scrollHeight) * 100;
    
    // Update progress bar
    progressBar.style.width = scrollProgress + '%';
    
    // Header scroll effect
    if (scrollTop > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Show/hide scroll to top button
    if (scrollTop > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
    
    lastScrollTop = scrollTop;
});

// Scroll to top functionality
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Download functionality - Download PDF workbook
function downloadProgram() {
    // Create a downloadable link to the PDF workbook
    const a = document.createElement('a');
    a.href = 'linguistics-program-workbook.pdf';
    a.download = 'linguistics-program-workbook.pdf';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    // Show confirmation message
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '✓ Downloaded!';
    button.style.background = 'var(--success)';
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
    }, 2000);
}

// Intersection Observer for section highlighting
const observerOptions = {
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Enhanced animations and interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '1';
    }, 100);

    // Lazy load heavy content
    const lazyElements = document.querySelectorAll('.section');
    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
            }
        });
    });

    lazyElements.forEach(el => lazyObserver.observe(el));

    // Add touch interactions for mobile
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navLinksContainer.classList.remove('active');
        document.querySelectorAll('.module-details.active').forEach(detail => {
            detail.classList.remove('active');
        });
        document.querySelectorAll('.module-card.expanded').forEach(card => {
            card.classList.remove('expanded');
        });
    }
});

// Performance optimization
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recalculate layouts if needed
    }, 250);
});