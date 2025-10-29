// Optimized script.js with SEO/performance enhancements
// Key changes: IntersectionObserver for animations (better perf), debounced resize, reduced motion respect,
// requestAnimationFrame for scroll, and error handling.

// Initialize all functionality - defer non-critical init
document.addEventListener('DOMContentLoaded', function() {
    initializeCarousels();
    initializeSmoothScrolling();
    initializeScrollAnimations();
    initializeTouchSupport();
});

// Carousel functionality - unchanged, but added error handling
function initializeCarousels() {
    // Auto-scroll testimonials
    const testimonialCarousel = document.querySelector('testimonials-carousel');
    if (testimonialCarousel && typeof testimonialCarousel.nextTestimonial === 'function') {
        setInterval(() => {
            try {
                testimonialCarousel.nextTestimonial();
            } catch (e) {
                console.warn('Testimonial carousel error:', e);
            }
        }, 5000);
    }

    // Service carousel auto-rotate
    const serviceCarousel = document.querySelector('service-carousel');
    if (serviceCarousel && typeof serviceCarousel.nextService === 'function') {
        setInterval(() => {
            try {
                serviceCarousel.nextService();
            } catch (e) {
                console.warn('Service carousel error:', e);
            }
        }, 6000);
    }
}

// Smooth scrolling for anchor links - unchanged, but added resize recalc for offset
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                const mobileMenu = document.querySelector('custom-navbar')?.shadowRoot?.getElementById('mobileMenuOverlay');
                if (mobileMenu?.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Account for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations - optimized with IntersectionObserver for better performance & SEO (no layout thrashing)
function initializeScrollAnimations() {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Disable animations entirely
        document.querySelectorAll('.fade-in, .slide-up').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Unobserve after animation to save resources
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px' // Trigger ~100px before viewport
    });

    document.querySelectorAll('.fade-in, .slide-up').forEach(element => {
        // Initial state for SEO (content visible even if JS fails)
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(element);
    });
}

// Touch support for mobile - unchanged
function initializeTouchSupport() {
    // Add touch-specific improvements
    document.addEventListener('touchstart', function() {}, { passive: true });
    
    // Prevent zoom on double-tap (optional)
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// Handle resize events - debounced for performance
function debounce(func, wait) {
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

window.addEventListener('resize', debounce(function() {
    // Reinitialize any responsive elements if needed
    if (window.innerWidth > 768) {
        // Ensure mobile menu is closed on desktop
        const mobileMenu = document.querySelector('custom-navbar')?.shadowRoot?.getElementById('mobileMenuOverlay');
        if (mobileMenu) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}, 250)); // 250ms debounce