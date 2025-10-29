class TestimonialsCarousel extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    max-width: 1000px;
                    margin: 0 auto;
                }
                
                .testimonials-container {
                    position: relative;
                    overflow: hidden;
                    border-radius: 20px;
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(59, 175, 218, 0.2);
                }
                
                .testimonials-track {
                    display: flex;
                    transition: transform 0.5s ease-in-out;
                }
                
                .testimonial-slide {
                    min-width: 100%;
                    padding: 3rem 2rem;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
                
                .client-avatar {
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #3BAFDA, #002B5B);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 1.5rem;
                    border: 3px solid rgba(59, 175, 218, 0.5);
                    overflow: hidden;
                }
                
                .client-avatar img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 50%;
                }
                
                .client-avatar i {
                    font-size: 2rem;
                    color: white;
                }
                
                .testimonial-text {
                    font-size: 1.1rem;
                    line-height: 1.7;
                    color: #e2e8f0;
                    margin-bottom: 1.5rem;
                    font-style: italic;
                    max-width: 600px;
                }
                
                .client-info {
                    margin-top: 1rem;
                }
                
                .client-name {
                    font-weight: 600;
                    color: white;
                    margin-bottom: 0.25rem;
                }
                
                .client-service {
                    color: #3BAFDA;
                    font-size: 0.9rem;
                }
                
                .carousel-dots {
                    display: flex;
                    justify-content: center;
                    gap: 0.5rem;
                    margin-top: 2rem;
                }
                
                .dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .dot.active {
                    background: #3BAFDA;
                    transform: scale(1.2);
                }
                
                .carousel-nav {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    background: rgba(59, 175, 218, 0.8);
                    border: none;
                    color: white;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    z-index: 10;
                }
                
                .carousel-nav:hover {
                    background: #3BAFDA;
                    transform: translateY(-50%) scale(1.1);
                }
                
                .carousel-nav.prev {
                    left: 1rem;
                }
                
                .carousel-nav.next {
                    right: 1rem;
                }
                
                /* Respect reduced motion */
                @media (prefers-reduced-motion: reduce) {
                    .testimonials-track {
                        transition: none;
                    }
                }
                
                @media (max-width: 768px) {
                    .testimonial-slide {
                        padding: 2rem 1rem;
                    }
                    
                    .carousel-nav {
                        width: 35px;
                        height: 35px;
                    }
                    
                    .carousel-nav.prev {
                        left: 0.5rem;
                    }
                    
                    .carousel-nav.next {
                        right: 0.5rem;
                    }
                }
            </style>
            
            <div class="testimonials-container" role="region" aria-label="Client Testimonials Carousel">
                <button class="carousel-nav prev" aria-label="Previous testimonial">
                    <i data-feather="chevron-left" aria-hidden="true"></i>
                </button>
                
                <div class="testimonials-track" role="list" aria-label="Testimonials">
                    <!-- Testimonial 1 -->
                    <section class="testimonial-slide" role="group" aria-labelledby="testimonial-1">
                        <div class="client-avatar">
                            <img src="images/sarahm.png" alt="Photo of Sarah M., client testimonial for HELB application in Kiambu">
                        </div>
                        <blockquote id="testimonial-1" class="testimonial-text">
                            "They helped me apply for HELB in minutes when I was completely stuck. The service was fast and professional in Kiambu!"
                        </blockquote>
                        <div class="client-info">
                            <div class="client-name">Sarah M.</div>
                            <div class="client-service">HELB Application</div>
                        </div>
                    </section>
                    
                    <!-- Testimonial 2 -->
                    <section class="testimonial-slide" role="group" aria-labelledby="testimonial-2">
                        <div class="client-avatar">
                            <img src="images/john.png" alt="Photo of John K., client testimonial for KRA services in Kiambu">
                        </div>
                        <blockquote id="testimonial-2" class="testimonial-text">
                            "Finally got my KRA sorted stress-free after struggling for weeks. CyberSphere made it so simple and quick in Kiambu!"
                        </blockquote>
                        <div class="client-info">
                            <div class="client-name">John K.</div>
                            <div class="client-service">KRA Services</div>
                        </div>
                    </section>
                    
                    <!-- Testimonial 3 -->
                    <section class="testimonial-slide" role="group" aria-labelledby="testimonial-3">
                        <div class="client-avatar">
                            <img src="images/david.jpeg" alt="Photo of David W., client testimonial for graphic design in Kiambu">
                        </div>
                        <blockquote id="testimonial-3" class="testimonial-text">
                            "My business cards turned out perfect — professional design and fast delivery. Highly recommended for any business needs in Kiambu!"
                        </blockquote>
                        <div class="client-info">
                            <div class="client-name">David W.</div>
                            <div class="client-service">Graphic Design</div>
                        </div>
                    </section>
                    
                    <!-- Testimonial 4 -->
                    <section class="testimonial-slide" role="group" aria-labelledby="testimonial-4">
                        <div class="client-avatar">
                            <img src="images/grace.png" alt="Photo of Grace N., client testimonial for passport services in Kiambu">
                        </div>
                        <blockquote id="testimonial-4" class="testimonial-text">
                            "The team helped me with my passport application and all the documentation. Saved me so much time and hassle in Kiambu!"
                        </blockquote>
                        <div class="client-info">
                            <div class="client-name">Grace N.</div>
                            <div class="client-service">Passport Services</div>
                        </div>
                    </section>
                </div>
                
                <button class="carousel-nav next" aria-label="Next testimonial">
                    <i data-feather="chevron-right" aria-hidden="true"></i>
                </button>
                
                <div class="carousel-dots" role="tablist" aria-label="Testimonial navigation">
                    <div class="dot active" data-index="0" role="tab" aria-selected="true" tabindex="0"></div>
                    <div class="dot" data-index="1" role="tab" aria-selected="false" tabindex="-1"></div>
                    <div class="dot" data-index="2" role="tab" aria-selected="false" tabindex="-1"></div>
                    <div class="dot" data-index="3" role="tab" aria-selected="false" tabindex="-1"></div>
                </div>
            </div>
        `;
        
        this.currentIndex = 0;
        this.track = this.shadowRoot.querySelector('.testimonials-track');
        this.dots = this.shadowRoot.querySelectorAll('.dot');
        this.slides = this.shadowRoot.querySelectorAll('.testimonial-slide');
        this.prevBtn = this.shadowRoot.querySelector('.carousel-nav.prev');
        this.nextBtn = this.shadowRoot.querySelector('.carousel-nav.next');
        
        this.initializeCarousel();
    }
    
    initializeCarousel() {
        // Add click and keyboard events to dots
        this.dots.forEach((dot, index) => {
            const handleDotActivate = () => {
                this.goToSlide(index);
            };
            dot.addEventListener('click', handleDotActivate);
            dot.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDotActivate();
                }
            });
        });
        
        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.prevTestimonial());
        this.nextBtn.addEventListener('click', () => this.nextTestimonial());
        
        // Keyboard navigation for carousel
        this.shadowRoot.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevTestimonial();
            if (e.key === 'ArrowRight') this.nextTestimonial();
        });
        
        // Initialize feather icons
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    }
    
    nextTestimonial() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.goToSlide(this.currentIndex);
    }
    
    prevTestimonial() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(this.currentIndex);
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
        
        // Update dots with ARIA
        this.dots.forEach((dot, i) => {
            const isActive = i === this.currentIndex;
            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-selected', isActive);
            dot.setAttribute('tabindex', isActive ? '0' : '-1');
        });
        
        // Announce active testimonial for screen readers
        const activeSlide = this.slides[index];
        activeSlide.setAttribute('aria-live', 'polite');
        setTimeout(() => activeSlide.removeAttribute('aria-live'), 1000);
    }
}

customElements.define('testimonials-carousel', TestimonialsCarousel);